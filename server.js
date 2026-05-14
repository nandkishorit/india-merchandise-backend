// Import required libraries
const express = require('express');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

// Initialize Express app
const app = express();
const port = 3006;

// Swagger JSDoc options
const swaggerOptions = {
  definition: {
    openapi: '3.0.0', // Specify OpenAPI version
    info: {
      title: 'My Node.js API', // API title
      version: '1.0.0', // API version
      description: 'This is the API documentation for my Node.js app',
    },
    servers: [
      {
        url: 'http://localhost:3006', // Server URL
      },
    ],
  },
  // Path to the API specs (e.g., controllers, routes)
  apis: ['./server.js'],
};

// Initialize Swagger JSDoc
const swaggerSpec = swaggerJsdoc(swaggerOptions);

// Serve Swagger API documentation
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Sample route to demonstrate Swagger documentation
/**
 * @swagger
 * /hello:
 *   get:
 *     summary: "Say hello"
 *     description: "This endpoint returns a hello message."
 *     responses:
 *       200:
 *         description: "Hello message"
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 message:
 *                   type: string
 *                   example: "Hello, world!"
 */
app.get('/admin/product/listing', (req, res) => {
  res.json({ res });
});


// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
  console.log(`Swagger UI is available at http://localhost:${port}/api-docs`);
});
