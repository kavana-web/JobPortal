import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Applications() {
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
      const response = await client.get('/applications/employer/all-applications');
      setApplications(response.data);
    } catch (err) {
      setError('Failed to fetch applications');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (applicationId, newStatus) => {
    try {
      await client.put(`/applications/${applicationId}`, {
        status: newStatus,
      });
      fetchApplications();
      alert(`Application status updated to ${newStatus}`);
    } catch (err) {
      setError('Failed to update status');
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
        <h1 className="text-3xl font-bold mb-8">Job Applications</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {applications.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No applications yet</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {applications.map((app) => (
              <div key={app._id} className="bg-white p-6 rounded-lg shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-primary mb-1">
                      {app.jobId?.title}
                    </h2>
                    <p className="text-gray-600 font-semibold">
                      {app.applicantId?.firstName} {app.applicantId?.lastName}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-full font-semibold ${getStatusColor(app.status)}`}>
                    {app.status}
                  </span>
                </div>

                <div className="mb-4">
                  <p className="text-sm text-gray-600">
                    <strong>Email:</strong> {app.applicantId?.email}
                  </p>
                  {app.applicantId?.phone && (
                    <p className="text-sm text-gray-600">
                      <strong>Phone:</strong> {app.applicantId?.phone}
                    </p>
                  )}
                  <p className="text-sm text-gray-600">
                    <strong>Applied:</strong> {new Date(app.appliedAt).toLocaleDateString()}
                  </p>
                </div>

                {app.coverLetter && (
                  <div className="bg-gray-50 p-4 rounded mb-4">
                    <p className="text-sm font-semibold mb-2">Cover Letter:</p>
                    <p className="text-gray-600 text-sm">{app.coverLetter}</p>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => updateStatus(app._id, 'Reviewing')}
                    disabled={app.status === 'Reviewing'}
                    className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition disabled:opacity-50"
                  >
                    Review
                  </button>
                  <button
                    onClick={() => updateStatus(app._id, 'Shortlisted')}
                    disabled={app.status === 'Shortlisted'}
                    className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition disabled:opacity-50"
                  >
                    Shortlist
                  </button>
                  <button
                    onClick={() => updateStatus(app._id, 'Accepted')}
                    disabled={app.status === 'Accepted'}
                    className="px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition disabled:opacity-50"
                  >
                    Accept
                  </button>
                  <button
                    onClick={() => updateStatus(app._id, 'Rejected')}
                    disabled={app.status === 'Rejected'}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition disabled:opacity-50"
                  >
                    Reject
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
