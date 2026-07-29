import express from 'express';
import {
  register,
  login,
  getProfile
} from '../controllers/auth.controller.js';

import {
  registerValidation,
  loginValidation,
  validate
} from '../validators/auth.validator.js';

import { protect } from '../middleware/auth.middleware.js';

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

export default router;