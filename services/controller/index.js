const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Load protos and create clients for inventory, shipping, reviews
const inventoryDef = protoLoader.loadSync(path.join(__dirname,'../../proto/inventory.proto'), { keepCase: true, longs: String, enums: String, arrays: true });
const shippingDef = protoLoader.loadSync(path.join(__dirname,'../../proto/shipping.proto'), { keepCase: true, longs: String, enums: String, arrays: true });
const reviewDef = protoLoader.loadSync(path.join(__dirname,'../../proto/review.proto'), { keepCase: true, longs: String, enums: String, arrays: true });

const InventoryService = grpc.loadPackageDefinition(inventoryDef).InventoryService;
const ShippingService = grpc.loadPackageDefinition(shippingDef).ShippingService;
const ReviewService = grpc.loadPackageDefinition(reviewDef).ReviewService;

const inventory = new InventoryService('127.0.0.1:3002', grpc.credentials.createInsecure());
const shipping = new ShippingService('127.0.0.1:3001', grpc.credentials.createInsecure());
const reviews = new ReviewService('127.0.0.1:3003', grpc.credentials.createInsecure());

// Routes
app.get('/products', (req, res) => {
  inventory.SearchAllProducts({}, (err, response) => {
    if (err) return res.status(500).json({ error: 'Inventory unreachable' });
    res.json(response.products);
  });
});

app.get('/product/:id', (req, res) => {
  inventory.SearchProductByID({ id: Number(req.params.id) }, (err, response) => {
    if (err) return res.status(500).json({ error: 'Inventory unreachable' });
    res.json(response);
  });
});

app.get('/shipping/:cep', (req, res) => {
  shipping.GetShippingRate({ cep: req.params.cep }, (err, response) => {
    if (err) return res.status(500).json({ error: 'Shipping unreachable' });
    res.json(response);
  });
});

app.get('/reviews/:id', (req, res) => {
  reviews.GetReviews({ id: Number(req.params.id) }, (err, response) => {
    if (err) return res.status(500).json({ error: 'Reviews unreachable' });
    res.json(response);
  });
});

app.post('/reviews', (req, res) => {
  const review = {
    productId: Number(req.body.productId),
    username: req.body.username,
    rating: Number(req.body.rating),
    comment: req.body.comment
  };
  reviews.AddReview(review, (err, response) => {
    if (err) return res.status(500).json({ error: 'Failed to add review' });
    res.json(response);
  });
});

const PORT = 3000;
app.listen(PORT, () => console.log('Controller (API) running on http://127.0.0.1:' + PORT));