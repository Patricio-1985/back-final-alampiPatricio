import 'dotenv/config';
import express from 'express';
import connectDB from './config/db.js';
import setupSwagger from './config/swagger.js';
import usersRouter from './router/users.router.js';
import petsRouter from './router/pets.router.js';
import adoptionRouter from './router/adoption.router.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();
const PORT = process.env.PORT || 8080;

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Swagger
setupSwagger(app);

// Routes
app.use('/api/users', usersRouter);
app.use('/api/pets', petsRouter); 
app.use('/api/adoptions', adoptionRouter);

// Error handler
app.use(errorHandler);

// DB + Server
connectDB().then(() => {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
});

export default app;