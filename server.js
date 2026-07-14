const express = require('express');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger-output.json');
const database = require('./data/database');

const app = express();
const port = process.env.PORT || 3000;


// Middlewares
app.use(express.json());


// Swagger docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));


//debugging middleware
// app.use((req, res, next) => {
//   console.log('Request:', req.method, req.url);
//   next();
// });


// Routes
app.use('/', require('./routes/index'));
app.use('/contacts', require('./routes/contacts'));



// Server
database.initDb((err) => {
  if (err) {
    console.error('Database connection failed:', err);
    process.exit(1);
  }

  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
});