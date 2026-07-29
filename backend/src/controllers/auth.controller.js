import { registerUser, loginUser } from '../services/auth.service.js';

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