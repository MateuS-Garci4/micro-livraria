const path = require('path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const products = [
  { id: 1, name: 'Clean Code', quantity: 10, price: 79.90, photo: '', author: 'Robert C. Martin' },
  { id: 2, name: 'Refactoring', quantity: 8, price: 89.90, photo: '', author: 'Martin Fowler' },
  { id: 3, name: 'Design Patterns', quantity: 5, price: 99.90, photo: '', author: 'GoF' }
];

const protoPath = path.join(__dirname, '../../proto/inventory.proto');
const packageDefinition = protoLoader.loadSync(protoPath, {
  keepCase: true,
  longs: String,
  enums: String,
  arrays: true,
});

const inventoryProto = grpc.loadPackageDefinition(packageDefinition).InventoryService;
const server = new grpc.Server();

server.addService(inventoryProto.service, {
  SearchAllProducts: (_, callback) => {
    callback(null, { products });
  },
  // Tarefa Prática #1: Implementação de SearchProductByID
  SearchProductByID: (payload, callback) => {
    const id = payload.request && payload.request.id ? Number(payload.request.id) : null;
    const product = products.find((p) => p.id === id) || null;
    callback(null, product);
  }
});

const port = '0.0.0.0:3002';
server.bindAsync(port, grpc.ServerCredentials.createInsecure(), (err, port) => {
  if (err) {
    console.error('Inventory service failed to start', err);
    return;
  }
  console.log('Inventory Service running at', port);
  server.start();
});