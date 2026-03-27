const Area = require('../models/Area');

// Get all areas
exports.getAllAreas = async (req, res) => {
  try {
    const areas = await Area.find();
    res.json({ success: true, data: areas });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get active areas
exports.getActiveAreas = async (req, res) => {
  try {
    const areas = await Area.find({ isActive: true });
    res.json({ success: true, data: areas });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single area
exports.getArea = async (req, res) => {
  try {
    const area = await Area.findById(req.params.id);
    if (!area) return res.status(404).json({ message: 'Area not found' });
    res.json({ success: true, data: area });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create area
exports.createArea = async (req, res) => {
  try {
    const area = new Area(req.body);
    await area.save();
    res.status(201).json({ success: true, data: area });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update area
exports.updateArea = async (req, res) => {
  try {
    const area = await Area.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!area) return res.status(404).json({ message: 'Area not found' });
    res.json({ success: true, data: area });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete area
exports.deleteArea = async (req, res) => {
  try {
    const area = await Area.findByIdAndDelete(req.params.id);
    if (!area) return res.status(404).json({ message: 'Area not found' });
    res.json({ success: true, message: 'Area deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
