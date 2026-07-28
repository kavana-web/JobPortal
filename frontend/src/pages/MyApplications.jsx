import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function MyApplications() {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await client.get('/applications/my-applications');
      setApplications(response.data);
    } catch (err) {
      setError('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const handleWithdraw = async (applicationId) => {
    if (window.confirm('Are you sure you want to withdraw this application?')) {
      try {
        await client.delete(`/applications/${applicationId}`);
        setApplications(applications.filter((app) => app._id !== applicationId));
        alert('Application withdrawn');
      } catch (err) {
        setError('Failed to withdraw application');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Applied':
        return 'bg-blue-100 text-blue-800';
      case 'Reviewing':
        return 'bg-yellow-100 text-yellow-800';
      case 'Shortlisted':
        return 'bg-green-100 text-green-800';
      case 'Rejected':
        return 'bg-red-100 text-red-800';
      case 'Accepted':
        return 'bg-emerald-100 text-emerald-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (loading) {
    return <div className="text-center py-20">Loading applications...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">My Applications</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {applications.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">You haven't applied for any jobs yet</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {applications.map((app) => (
              <div key={app._id} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-primary mb-2">
                      {app.jobId?.title}
                    </h2>
                    <p className="text-gray-600">{app.jobId?.company}</p>
                  </div>
                  <span className={`px-4 py-2 rounded-full font-semibold ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
                  <span>📍 {app.jobId?.location}</span>
                  <span>💼 {app.jobId?.jobType}</span>
                  <span>📅 {new Date(app.appliedAt).toLocaleDateString()}</span>
                </div>

                {app.coverLetter && (
                  <div className="bg-gray-50 p-4 rounded mb-4">
                    <p className="text-sm font-semibold mb-2">Your Cover Letter:</p>
                    <p className="text-gray-600">{app.coverLetter}</p>
                  </div>
                )}

                <div className="flex gap-4">
                  <button
                    onClick={() => handleWithdraw(app._id)}
                    className="px-6 py-2 border border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition"
                  >
                    Withdraw
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
