import { registerUser, loginUser } from '../services/auth.service.js';
import * as purchaseService from '../services/purchase.service.js';

export const register = async (req, res) => {
  try {
    const user = await registerUser(req.body);

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: user
    });
  } catch (error) {
    const status =
      error.message === 'User already exists'
        ? 409
        : 500;

    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

export const login = async (req, res) => {
  try {
    const user = await loginUser(req.body);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: user
    });
  } catch (error) {
    const status =
      error.message === 'Invalid email or password'
        ? 401
        : 500;

    res.status(status).json({
      success: false,
      message: error.message
    });
  }
};

export const getProfile = async (req, res) => {
  res.status(200).json({
    success: true,
    data: req.user
  });
};

export const getMyPurchases = async (req, res) => {
  try {
    const purchases = await purchaseService.getUserPurchases(req.user._id);
    res.status(200).json({
      success: true,
      data: purchases
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getAllPurchasesAdmin = async (req, res) => {
  try {
    const purchases = await purchaseService.getAllPurchases();
    res.status(200).json({
      success: true,
      data: purchases
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};