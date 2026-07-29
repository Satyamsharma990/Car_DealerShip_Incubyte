import express from 'express';
import {
  register,
  login,
  getProfile,
  getMyPurchases,
  getAllPurchasesAdmin
} from '../controllers/auth.controller.js';

import {
  registerValidation,
  loginValidation,
  validate
} from '../validators/auth.validator.js';

import { protect } from '../middleware/auth.middleware.js';
import { authorize } from '../middleware/role.middleware.js';

const router = express.Router();

router.post(
  '/register',
  registerValidation,
  validate,
  register
);

router.post(
  '/login',
  loginValidation,
  validate,
  login
);

router.get('/profile', protect, getProfile);

router.get('/purchases', protect, getMyPurchases);
router.get('/purchases/all', protect, authorize('admin'), getAllPurchasesAdmin);

export default router;