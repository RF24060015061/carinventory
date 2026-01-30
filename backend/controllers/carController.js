const Car = require("../models/carModel");

// Add a new car
exports.addCar = async (req, res) => {
  try {
    const newCar = new Car(req.body);
    await newCar.save();
    res.status(201).json(newCar);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update single car by ID
exports.updateCar = async (req, res) => {
  try {
    const updatedCar = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(updatedCar);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Update multiple cars by filter
exports.updateMultipleCars = async (req, res) => {
  try {
    const { filter, update } = req.body;
    const result = await Car.updateMany(filter, update);
    res.json(result);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// Delete car by ID
exports.deleteCar = async (req, res) => {
  try {
    await Car.findByIdAndDelete(req.params.id);
    res.json({ message: "Car deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// List all cars
exports.getAllCars = async (req, res) => {
  try {
    const cars = await Car.find();
    res.json(cars);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// List cars older than 5 years (based on current year)
exports.getOldCars = async (req, res) => {
  try {
    const currentYear = new Date().getFullYear();
    const cars = await Car.find(
      { year: { $lt: currentYear - 5 } },
      "model make registrationNumber currentOwner"
    );
    res.json(cars);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};
