import Purchase from '../models/purchase.model.js';

export const createPurchase = async (userId, vehicle) => {
  const purchase = new Purchase({
    user: userId,
    vehicleMake: vehicle.make,
    vehicleModel: vehicle.model,
    category: vehicle.category,
    price: vehicle.price
  });

  return await purchase.save();
};

export const getUserPurchases = async (userId) => {
  return await Purchase.find({ user: userId }).sort({ purchasedAt: -1 });
};

export const getAllPurchases = async () => {
  return await Purchase.find()
    .sort({ purchasedAt: -1 })
    .populate('user', 'name email');
};
