const express = require('express');
const router = express.Router();
const { 
  getUserProfile, 
  getUserById, 
  updateProfile, 
  searchEmployers, 
  searchJobSeekers 
} = require('../controllers/userController');
const { authenticateToken } = require('../middleware/auth');

// Protected routes
router.get('/profile/me', authenticateToken, getUserProfile);
router.put('/profile', authenticateToken, updateProfile);

// Public routes
router.get('/:id', getUserById);
router.get('/search/employers', searchEmployers);
router.get('/search/job-seekers', searchJobSeekers);

module.exports = router;
