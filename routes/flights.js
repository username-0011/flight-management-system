const express = require('express');
const router = express.Router();
const Flight = require('../models/Flight');
const { body, validationResult } = require('express-validator');

// Get all flights with optional filtering
router.get('/', async (req, res) => {
  try {
    const { 
      origin, 
      destination, 
      name,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      page = 1,
      limit = 20
    } = req.query;

    // Build filter object
    const filter = {};
    
    if (origin) {
      filter.origin = new RegExp(origin, 'i');
    }
    
    if (destination) {
      filter.destination = new RegExp(destination, 'i');
    }
    
    if (name) {
      filter.name = new RegExp(name, 'i');
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const flights = await Flight.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .lean();

    const totalFlights = await Flight.countDocuments(filter);

    res.json({
      success: true,
      data: flights,
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(totalFlights / parseInt(limit)),
        totalFlights,
        hasNext: skip + flights.length < totalFlights,
        hasPrev: parseInt(page) > 1
      }
    });
  } catch (error) {
    console.error('Error fetching flights:', error);
    res.status(500).json({ success: false, message: 'Error fetching flights' });
  }
});

// Get flight by ID
router.get('/:id', async (req, res) => {
  try {
    const flight = await Flight.findById(req.params.id);
    
    if (!flight) {
      return res.status(404).json({ success: false, message: 'Flight not found' });
    }

    res.json({ success: true, data: flight });
  } catch (error) {
    console.error('Error fetching flight:', error);
    res.status(500).json({ success: false, message: 'Error fetching flight' });
  }
});

// Create new flight
router.post('/', [
  body('name').notEmpty().withMessage('Flight name is required'),
  body('origin').notEmpty().withMessage('Origin is required'),
  body('destination').notEmpty().withMessage('Destination is required'),
  body('price').isNumeric().withMessage('Price must be a number')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const flightData = req.body;
    const flight = new Flight(flightData);
    await flight.save();

    res.status(201).json({ success: true, data: flight });
  } catch (error) {
    console.error('Error creating flight:', error);
    res.status(500).json({ success: false, message: 'Error creating flight' });
  }
});

// Update flight
router.put('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!flight) {
      return res.status(404).json({ success: false, message: 'Flight not found' });
    }

    res.json({ success: true, data: flight });
  } catch (error) {
    console.error('Error updating flight:', error);
    res.status(500).json({ success: false, message: 'Error updating flight' });
  }
});

// Delete flight
router.delete('/:id', async (req, res) => {
  try {
    const flight = await Flight.findByIdAndDelete(req.params.id);

    if (!flight) {
      return res.status(404).json({ success: false, message: 'Flight not found' });
    }

    res.json({ success: true, message: 'Flight deleted successfully' });
  } catch (error) {
    console.error('Error deleting flight:', error);
    res.status(500).json({ success: false, message: 'Error deleting flight' });
  }
});

// Search flights by origin and destination
router.get('/search', async (req, res) => {
  try {
    const { origin, destination, name } = req.query;

    if (!origin && !destination && !name) {
      return res.status(400).json({ 
        success: false, 
        message: 'At least one search criteria is required' 
      });
    }

    const filter = {};
    
    if (origin) {
      filter.origin = new RegExp(origin, 'i');
    }
    
    if (destination) {
      filter.destination = new RegExp(destination, 'i');
    }
    
    if (name) {
      filter.name = new RegExp(name, 'i');
    }

    const flights = await Flight.find(filter).sort({ createdAt: -1 });

    res.json({ success: true, data: flights });
  } catch (error) {
    console.error('Error searching flights:', error);
    res.status(500).json({ success: false, message: 'Error searching flights' });
  }
});

module.exports = router;
