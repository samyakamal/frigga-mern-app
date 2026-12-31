const express = require('express');
const router = express.Router();
const {
  getAllResources,
  getResourceById,
  createResource,
  updateResource,
  deleteResource
} = require('../controllers/resourceController');

// Get all resources (with optional search/filters)
router.get('/', getAllResources);

// Get single resource by ID
router.get('/:id', getResourceById);

// Create a new resource
router.post('/', createResource);

// Update a resource
router.put('/:id', updateResource);
router.patch('/:id', updateResource);

// Delete a resource
router.delete('/:id', deleteResource);

module.exports = router;