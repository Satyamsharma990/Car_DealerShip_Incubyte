import express from 'express';
import {
  addVehicle,
  getAllVehicles,
  searchVehicle,
  getVehicle,
  editVehicle,
  removeVehicle,
  purchaseVehicle
} from '../controllers/vehicle.controller.js';

import { protect } from '../middleware/auth.middleware.js';
import {
  createVehicleValidation,
  validate
} from '../validators/vehicle.validator.js';

const router = express.Router();

router.use(protect);

router.post('/', createVehicleValidation, validate, addVehicle);

router.get('/', getAllVehicles);

router.get('/search', searchVehicle);

router.post('/:id/purchase', purchaseVehicle);

router.get('/:id', getVehicle);

router.put('/:id', createVehicleValidation, validate, editVehicle);

router.delete('/:id', removeVehicle);

export default router;