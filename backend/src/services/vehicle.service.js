import Vehicle from '../models/vehicle.model.js';

export const createVehicle = async (vehicleData) => {
  return await Vehicle.create(vehicleData);
};

export const getVehicles = async () => {
  return await Vehicle.find();
};

export const searchVehicles = async (query) => {
  const {
    make,
    model,
    category,
    minPrice,
    maxPrice
  } = query;

  const filter = {};

  if (make) {
    filter.make = { $regex: make, $options: 'i' };
  }

  if (model) {
    filter.model = { $regex: model, $options: 'i' };
  }

  if (category) {
    filter.category = { $regex: category, $options: 'i' };
  }

  if (minPrice || maxPrice) {
    filter.price = {};

    if (minPrice) {
      filter.price.$gte = Number(minPrice);
    }

    if (maxPrice) {
      filter.price.$lte = Number(maxPrice);
    }
  }

  return await Vehicle.find(filter);
};

export const getVehicleById = async (id) => {
  return await Vehicle.findById(id);
};

export const updateVehicle = async (id, data) => {
  return await Vehicle.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true
  });
};

export const deleteVehicle = async (id) => {
  return await Vehicle.findByIdAndDelete(id);
};

export const purchaseVehicle = async (id) => {
  const vehicle = await Vehicle.findById(id);

  if (!vehicle) {
    return null;
  }

  if (vehicle.quantity <= 0) {
    throw new Error('Vehicle is out of stock');
  }

  vehicle.quantity -= 1;

  await vehicle.save();

  return vehicle;
};

export const restockVehicle = async (id, quantity) => {
  const vehicle = await Vehicle.findById(id);

  if (!vehicle) {
    return null;
  }

  vehicle.quantity += Number(quantity);

  await vehicle.save();

  return vehicle;
};