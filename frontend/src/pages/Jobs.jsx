import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Jobs() {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    location: '',
    jobType: '',
    page: 1,
  });

  useEffect(() => {
    fetchJobs();
  }, [filters]);

  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await client.get('/jobs', { params: filters });
      setJobs(response.data.jobs);
    } catch (err) {
      setError('Failed to fetch jobs');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
      page: 1,
    }));
  };

  if (loading) {
    return <div className="text-center py-20">Loading jobs...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Job Listings</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {/* Filters */}
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <div className="grid md:grid-cols-4 gap-4">
            <input
              type="text"
              name="search"
              placeholder="Search jobs..."
              value={filters.search}
              onChange={handleFilterChange}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
            />
            <input
              type="text"
              name="location"
              placeholder="Location"
              value={filters.location}
              onChange={handleFilterChange}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
            />
            <select
              name="jobType"
              value={filters.jobType}
              onChange={handleFilterChange}
              className="px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="">All Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Internship">Internship</option>
            </select>
            <button
              onClick={() => setFilters({ search: '', location: '', jobType: '', page: 1 })}
              className="bg-secondary text-white px-4 py-2 rounded-lg hover:bg-primary transition"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Jobs List */}
        {jobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No jobs found</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {jobs.map((job) => (
              <div key={job._id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                <Link to={`/job/${job._id}`} className="group">
                  <h2 className="text-2xl font-bold text-primary group-hover:text-secondary mb-2">
                    {job.title}
                  </h2>
                </Link>
                <p className="text-gray-600 mb-2">{job.company}</p>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                  <span>📍 {job.location}</span>
                  <span>💼 {job.jobType}</span>
                  {job.salary?.min && (
                    <span>💰 ${job.salary.min.toLocaleString()} - ${job.salary.max?.toLocaleString()}</span>
                  )}
                </div>
                <p className="text-gray-600 mb-4 line-clamp-2">{job.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {job.skills?.slice(0, 3).map((skill, index) => (
                    <span key={index} className="bg-blue-100 text-primary px-3 py-1 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                  {job.skills?.length > 3 && (
                    <span className="text-gray-500 text-sm">+{job.skills.length - 3} more</span>
                  )}
                </div>
                <Link
                  to={`/job/${job._id}`}
                  className="inline-block bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
