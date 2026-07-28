const Application = require('../models/Application');
const Job = require('../models/Job');

// Apply for a job
exports.applyForJob = async (req, res) => {
  try {
    const { jobId, coverLetter } = req.body;

    if (!jobId) {
      return res.status(400).json({ message: 'Job ID required' });
    }

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if already applied
    const existingApplication = await Application.findOne({
      jobId,
      applicantId: req.userId
    });

    if (existingApplication) {
      return res.status(409).json({ message: 'You have already applied for this job' });
    }

    // Create application
    const application = new Application({
      jobId,
      applicantId: req.userId,
      coverLetter
    });

    await application.save();

    // Increment application count
    job.applicationCount = (job.applicationCount || 0) + 1;
    await job.save();

    res.status(201).json({
      message: 'Application submitted successfully',
      application
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get applications for a job seeker
exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicantId: req.userId })
      .populate('jobId', 'title company location jobType salary')
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get applications for a job (Employer only)
exports.getJobApplications = async (req, res) => {
  try {
    const { jobId } = req.params;

    // Check if job belongs to the employer
    const job = await Job.findById(jobId);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    const applications = await Application.find({ jobId })
      .populate('applicantId', 'firstName lastName email phone skills experience')
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update application status (Employer only)
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({ message: 'Status required' });
    }

    const application = await Application.findById(applicationId).populate('jobId');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user is the employer
    if (application.jobId.postedBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    application.status = status;
    application.updatedAt = Date.now();
    await application.save();

    res.json({
      message: 'Application status updated',
      application
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get all applications for employer
exports.getEmployerApplications = async (req, res) => {
  try {
    // Find all jobs posted by this employer
    const jobs = await Job.find({ postedBy: req.userId }).select('_id');
    const jobIds = jobs.map(job => job._id);

    // Get all applications for these jobs
    const applications = await Application.find({ jobId: { $in: jobIds } })
      .populate('jobId', 'title company')
      .populate('applicantId', 'firstName lastName email phone')
      .sort({ appliedAt: -1 });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Withdraw application
exports.withdrawApplication = async (req, res) => {
  try {
    const { applicationId } = req.params;

    const application = await Application.findById(applicationId);

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Check if user is the applicant
    if (application.applicantId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' });
    }

    await Application.findByIdAndDelete(applicationId);

    // Decrement application count
    const job = await Job.findById(application.jobId);
    if (job) {
      job.applicationCount = Math.max(0, job.applicationCount - 1);
      await job.save();
    }

    res.json({ message: 'Application withdrawn successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
