import { body, validationResult } from 'express-validator';

export const createVehicleValidation = [
  body('make').notEmpty().withMessage('Make is required'),

  body('model').notEmpty().withMessage('Model is required'),

  body('category').notEmpty().withMessage('Category is required'),

  body('price')
    .isFloat({ min: 0 })
    .withMessage('Price must be greater than or equal to 0'),

  body('quantity')
    .isInt({ min: 0 })
    .withMessage('Quantity must be at least 0')
];

export const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      errors: errors.array()
    });
  }

  next();
};