Micro-livraria (exercícios) - Completed package
==============================================

This package contains a minimal, runnable version of the micro-livraria example with the three practical tasks completed:

- Task 1: Inventory.SearchProductByID implemented (.proto + service + controller route)
- Task 2: Reviews microservice implemented (.proto + service + controller routes)
- Task 3: shipping.Dockerfile provided for building a Docker image for the shipping service

How to run locally (development)
--------------------------------
1. Install Node.js (v16+ recommended).
2. Extract the project and run:
   npm install
   npm run start

This will start four services concurrently (controller on 3000, shipping on 3001, inventory on 3002, reviews on 3003).

Test the endpoints:
- GET http://localhost:3000/products
- GET http://localhost:3000/product/1
- GET http://localhost:3000/shipping/30140071
- GET http://localhost:3000/reviews/1
- POST http://localhost:3000/reviews  (body: { productId, username, rating, comment })

Docker (build shipping image)
-----------------------------
Build image from project root:
  docker build -t micro-livraria/shipping -f shipping.Dockerfile ./

Run the container:
  docker run -ti --name shipping -p 3001:3001 micro-livraria/shipping

Notes
-----
- This is a minimal educational setup. In production you'd use persistence (DB), proper error handling, environment variables, and orchestration.