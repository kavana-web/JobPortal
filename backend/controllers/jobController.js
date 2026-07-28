const Job = require('../models/Job');
const User = require('../models/User');

// Get all jobs with filters
exports.getAllJobs = async (req, res) => {
  try {
    const { search, location, jobType, experience, page = 1, limit = 10 } = req.query;
    const query = { status: 'Active' };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } }
      ];
    }

    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    if (jobType) {
      query.jobType = jobType;
    }

    if (experience) {
      query.experience = experience;
    }

    const skip = (page - 1) * limit;
    const jobs = await Job.find(query)
      .populate('postedBy', 'firstName lastName companyName email')
      .limit(parseInt(limit))
      .skip(skip)
      .sort({ createdAt: -1 });

    const total = await Job.countDocuments(query);

    res.json({
      jobs,
      total,
      pages: Math.ceil(total / limit),
      currentPage: parseInt(page)
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get single job
exports.getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('postedBy', 'firstName lastName companyName email phone companyDescription');
    
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    res.json(job);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Post a new job (Employer only)
exports.postJob = async (req, res) => {
  try {
    const { title, description, company, location, jobType, salary, skills, experience } = req.body;

    if (!title || !description || !company || !location || !jobType) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const newJob = new Job({
      title,
      description,
      company,
      location,
      jobType,
      salary,
      skills: skills || [],
      experience,
      postedBy: req.userId
    });

    await newJob.save();
    const job = await newJob.populate('postedBy', 'firstName lastName companyName');

    res.status(201).json({
      message: 'Job posted successfully',
      job
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Update job (Employer only)
exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    // Check if user is the one who posted the job
    if (job.postedBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to update this job' });
    }

    const { title, description, company, location, jobType, salary, skills, experience, status } = req.body;

    if (title) job.title = title;
    if (description) job.description = description;
    if (company) job.company = company;
    if (location) job.location = location;
    if (jobType) job.jobType = jobType;
    if (salary) job.salary = salary;
    if (skills) job.skills = skills;
    if (experience) job.experience = experience;
    if (status) job.status = status;
    job.updatedAt = Date.now();

    await job.save();
    const updatedJob = await job.populate('postedBy', 'firstName lastName companyName');

    res.json({
      message: 'Job updated successfully',
      job: updatedJob
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Delete job (Employer only)
exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    if (job.postedBy.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized to delete this job' });
    }

    await Job.findByIdAndDelete(req.params.id);

    res.json({ message: 'Job deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// Get jobs posted by employer
exports.getEmployerJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.userId })
      .sort({ createdAt: -1 });

    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};
