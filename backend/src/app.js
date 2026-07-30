import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import vehicleRoutes from './routes/vehicle.routes.js';

const app = express();

const corsOrigin = (process.env.CORS_ORIGIN || "http://localhost:5173").replace(/\/+$/, '');
app.use(cors(
  {
    origin: corsOrigin,
    credentials: true,
  }
));
app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Car Dealership Inventory API is running'
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/vehicles', vehicleRoutes);

export default app;