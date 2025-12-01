const path = require('path');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');

const protoPath = path.join(__dirname, '../../proto/review.proto');
const packageDefinition = protoLoader.loadSync(protoPath, {
  keepCase: true,
  longs: String,
  enums: String,
  arrays: true,
});

const reviewsPackage = grpc.loadPackageDefinition(packageDefinition).ReviewService;
const server = new grpc.Server();

const reviewsData = [];

server.addService(reviewsPackage.service, {
  GetReviews: (call, callback) => {
    const productId = call.request && call.request.id ? Number(call.request.id) : null;
    const productReviews = reviewsData.filter((r) => r.productId === productId);
    callback(null, { reviews: productReviews });
  },
  AddReview: (call, callback) => {
    const review = call.request;
    review.date = new Date().toISOString();
    reviewsData.push(review);
    callback(null, { success: true, message: 'Avaliação adicionada com sucesso!' });
  }
});

const port = '0.0.0.0:3003';
server.bindAsync(port, grpc.ServerCredentials.createInsecure(), (err, port) => {
  if (err) {
    console.error('Review service failed to start', err);
    return;
  }
  console.log('Reviews Service running at', port);
  server.start();
});