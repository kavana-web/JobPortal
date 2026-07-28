import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [applying, setApplying] = useState(false);

  useEffect(() => {
    fetchJob();
  }, [id]);

  const fetchJob = async () => {
    try {
      setLoading(true);
      const response = await client.get(`/jobs/${id}`);
      setJob(response.data);
    } catch (err) {
      setError('Failed to fetch job details');
    } finally {
      setLoading(false);
    }
  };

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    if (user.role !== 'job_seeker') {
      setError('Only job seekers can apply for jobs');
      return;
    }

    try {
      setApplying(true);
      await client.post('/applications', {
        jobId: id,
        coverLetter,
      });
      alert('Application submitted successfully!');
      setShowApplyModal(false);
      setCoverLetter('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit application');
    } finally {
      setApplying(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading job details...</div>;
  }

  if (!job) {
    return <div className="text-center py-20">Job not found</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        <button
          onClick={() => navigate(-1)}
          className="text-primary hover:text-secondary mb-6 font-semibold"
        >
          ← Back
        </button>

        <div className="bg-white rounded-lg shadow p-8">
          <h1 className="text-4xl font-bold text-primary mb-2">{job.title}</h1>
          <p className="text-xl text-gray-600 mb-6">{job.company}</p>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Job Details</h3>
              <div className="space-y-3">
                <p>
                  <strong>Location:</strong> {job.location}
                </p>
                <p>
                  <strong>Type:</strong> {job.jobType}
                </p>
                <p>
                  <strong>Experience:</strong> {job.experience || 'Not specified'}
                </p>
                {job.salary?.min && (
                  <p>
                    <strong>Salary:</strong> ${job.salary.min.toLocaleString()} - $
                    {job.salary.max?.toLocaleString()} {job.salary.currency}
                  </p>
                )}
                <p>
                  <strong>Applications:</strong> {job.applicationCount}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Employer</h3>
              <div className="space-y-2">
                <p>
                  <strong>Name:</strong> {job.postedBy.firstName} {job.postedBy.lastName}
                </p>
                <p>
                  <strong>Email:</strong> {job.postedBy.email}
                </p>
                {job.postedBy.phone && (
                  <p>
                    <strong>Phone:</strong> {job.postedBy.phone}
                  </p>
                )}
                {job.postedBy.companyName && (
                  <p>
                    <strong>Company:</strong> {job.postedBy.companyName}
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-4">Description</h3>
            <p className="text-gray-600 whitespace-pre-wrap">{job.description}</p>
          </div>

          {job.skills?.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold mb-4">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill, index) => (
                  <span key={index} className="bg-blue-100 text-primary px-4 py-2 rounded-full">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          )}

          {user?.role === 'job_seeker' && (
            <button
              onClick={() => setShowApplyModal(true)}
              className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-secondary transition"
            >
              Apply Now
            </button>
          )}
        </div>

        {/* Apply Modal */}
        {showApplyModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow max-w-md w-full p-8">
              <h2 className="text-2xl font-bold mb-4">Apply for Position</h2>

              <form onSubmit={handleApply}>
                <textarea
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Write your cover letter..."
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:border-primary mb-4 h-32"
                  required
                />

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setShowApplyModal(false)}
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={applying}
                    className="flex-1 px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition disabled:opacity-50"
                  >
                    {applying ? 'Submitting...' : 'Submit Application'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
