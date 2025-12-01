const path = require('path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const protoPath = path.join(__dirname, '../../proto/shipping.proto');
const packageDefinition = protoLoader.loadSync(protoPath, {
  keepCase: true,
  longs: String,
  enums: String,
  arrays: true,
});

const shippingProto = grpc.loadPackageDefinition(packageDefinition).ShippingService;
const server = new grpc.Server();

// Simple shipping logic: price depends on cep length or numeric sum (just demo)
server.addService(shippingProto.service, {
  GetShippingRate: (payload, callback) => {
    const cep = payload.request && payload.request.cep ? payload.request.cep.toString() : '';
    // Dummy formula: base 10 + (digits sum mod 20) / 10
    const digits = cep.replace(/\D/g, '').split('').reduce((s, c) => s + (Number(c) || 0), 0);
    const price = 10 + ((digits % 20) / 10);
    callback(null, { price });
  }
});

const port = '0.0.0.0:3001';
server.bindAsync(port, grpc.ServerCredentials.createInsecure(), (err, port) => {
  if (err) {
    console.error('Shipping service failed to start', err);
    return;
  }
  console.log('Shipping Service running at', port);
  server.start();
});