import express from 'express';
import {
  addVehicle,
  getAllVehicles,
  searchVehicle,
  getVehicle,
  editVehicle,
  removeVehicle,
  purchaseVehicle,
  restockVehicle
} from '../controllers/vehicle.controller.js';

import { authorize } from '../middleware/role.middleware.js';
import { protect } from '../middleware/auth.middleware.js';
import {
  createVehicleValidation,
  validate
} from '../validators/vehicle.validator.js';

const router = express.Router();

router.use(protect);

router.post('/', authorize('admin'), createVehicleValidation, validate, addVehicle);

router.get('/', getAllVehicles);

router.get('/search', searchVehicle);

router.post('/:id/purchase', purchaseVehicle);

router.post('/:id/restock', authorize('admin'), restockVehicle);

router.get('/:id', getVehicle);

router.put('/:id', authorize('admin'), createVehicleValidation, validate, editVehicle);

router.delete('/:id', authorize('admin'), removeVehicle);

export default router;