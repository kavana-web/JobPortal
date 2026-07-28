const express = require('express');
const router = express.Router();
const { 
  getAllJobs, 
  getJobById, 
  postJob, 
  updateJob, 
  deleteJob, 
  getEmployerJobs 
} = require('../controllers/jobController');
const { authenticateToken, verifyRole } = require('../middleware/auth');

// Public routes
router.get('/', getAllJobs);
router.get('/:id', getJobById);

// Protected routes
router.post('/', authenticateToken, verifyRole(['employer']), postJob);
router.put('/:id', authenticateToken, verifyRole(['employer']), updateJob);
router.delete('/:id', authenticateToken, verifyRole(['employer']), deleteJob);
router.get('/employer/my-jobs', authenticateToken, verifyRole(['employer']), getEmployerJobs);

module.exports = router;
