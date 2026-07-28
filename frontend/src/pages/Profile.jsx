import React, { useState, useEffect } from 'react';
import client from '../api/client';
import { useAuth } from '../context/AuthContext';

export default function Profile() {
  const { user, getCurrentUser } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [skills, setSkills] = useState([]);
  const [skillInput, setSkillInput] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    experience: '',
    education: '',
    companyName: '',
    companyDescription: '',
    companyWebsite: '',
  });

  useEffect(() => {
    if (user) {
      setFormData({
        firstName: user.firstName || '',
        lastName: user.lastName || '',
        phone: user.phone || '',
        experience: user.experience || '',
        education: user.education || '',
        companyName: user.companyName || '',
        companyDescription: user.companyDescription || '',
        companyWebsite: user.companyWebsite || '',
      });
      setSkills(user.skills || []);
    }
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setSkills([...skills, skillInput.trim()]);
      setSkillInput('');
    }
  };

  const removeSkill = (index) => {
    setSkills(skills.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      setLoading(true);
      await client.put('/users/profile', {
        ...formData,
        skills: user?.role === 'job_seeker' ? skills : undefined,
      });
      setSuccess('Profile updated successfully!');
      setEditMode(false);
      getCurrentUser();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return <div className="text-center py-20">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">My Profile</h1>
            <button
              onClick={() => setEditMode(!editMode)}
              className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-secondary transition"
            >
              {editMode ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
              {error}
            </div>
          )}

          {success && (
            <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
              {success}
            </div>
          )}

          {editMode ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">First Name</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Last Name</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                />
              </div>

              {user.role === 'job_seeker' ? (
                <>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Experience</label>
                    <textarea
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      rows="4"
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                      placeholder="Describe your work experience"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Education</label>
                    <textarea
                      name="education"
                      value={formData.education}
                      onChange={handleChange}
                      rows="4"
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                      placeholder="Describe your education"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Skills</label>
                    <div className="flex gap-2 mb-2">
                      <input
                        type="text"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                        className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                        placeholder="Add a skill"
                      />
                      <button
                        type="button"
                        onClick={addSkill}
                        className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-secondary transition"
                      >
                        Add
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-primary px-3 py-1 rounded-full flex items-center gap-2"
                        >
                          {skill}
                          <button
                            type="button"
                            onClick={() => removeSkill(index)}
                            className="font-bold hover:text-red-500"
                          >
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Company Name</label>
                    <input
                      type="text"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Company Description</label>
                    <textarea
                      name="companyDescription"
                      value={formData.companyDescription}
                      onChange={handleChange}
                      rows="4"
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                      placeholder="Tell about your company"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Company Website</label>
                    <input
                      type="url"
                      name="companyWebsite"
                      value={formData.companyWebsite}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                    />
                  </div>
                </>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-secondary transition disabled:opacity-50"
              >
                {loading ? 'Updating...' : 'Update Profile'}
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Personal Information</h3>
                <p className="text-gray-600">
                  <strong>Name:</strong> {user.firstName} {user.lastName}
                </p>
                <p className="text-gray-600">
                  <strong>Email:</strong> {user.email}
                </p>
                {user.phone && (
                  <p className="text-gray-600">
                    <strong>Phone:</strong> {user.phone}
                  </p>
                )}
                <p className="text-gray-600">
                  <strong>Role:</strong> {user.role === 'job_seeker' ? 'Job Seeker' : 'Employer'}
                </p>
              </div>

              {user.role === 'job_seeker' ? (
                <>
                  {user.experience && (
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Experience</h3>
                      <p className="text-gray-600 whitespace-pre-wrap">{user.experience}</p>
                    </div>
                  )}

                  {user.education && (
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Education</h3>
                      <p className="text-gray-600 whitespace-pre-wrap">{user.education}</p>
                    </div>
                  )}

                  {user.skills && user.skills.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        {user.skills.map((skill, index) => (
                          <span key={index} className="bg-blue-100 text-primary px-3 py-1 rounded-full">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <>
                  {user.companyName && (
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Company</h3>
                      <p className="text-gray-600">
                        <strong>Name:</strong> {user.companyName}
                      </p>
                    </div>
                  )}

                  {user.companyDescription && (
                    <div>
                      <h3 className="text-lg font-semibold mb-2">About Company</h3>
                      <p className="text-gray-600 whitespace-pre-wrap">{user.companyDescription}</p>
                    </div>
                  )}

                  {user.companyWebsite && (
                    <div>
                      <h3 className="text-lg font-semibold mb-2">Website</h3>
                      <a href={user.companyWebsite} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                        {user.companyWebsite}
                      </a>
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
