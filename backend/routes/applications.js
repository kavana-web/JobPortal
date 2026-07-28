const express = require('express');
const router = express.Router();
const { 
  applyForJob, 
  getMyApplications, 
  getJobApplications, 
  updateApplicationStatus, 
  getEmployerApplications,
  withdrawApplication 
} = require('../controllers/applicationController');
const { authenticateToken, verifyRole } = require('../middleware/auth');

// Job Seeker routes
router.post('/', authenticateToken, verifyRole(['job_seeker']), applyForJob);
router.get('/my-applications', authenticateToken, verifyRole(['job_seeker']), getMyApplications);
router.delete('/:applicationId', authenticateToken, verifyRole(['job_seeker']), withdrawApplication);

// Employer routes
router.get('/job/:jobId', authenticateToken, verifyRole(['employer']), getJobApplications);
router.put('/:applicationId', authenticateToken, verifyRole(['employer']), updateApplicationStatus);
router.get('/employer/all-applications', authenticateToken, verifyRole(['employer']), getEmployerApplications);

module.exports = router;
