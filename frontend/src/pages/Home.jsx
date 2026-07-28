import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-secondary text-white py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Find Your Dream Job
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Connect with top employers and opportunities
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              to="/jobs"
              className="bg-accent text-primary px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
            >
              Browse Jobs
            </Link>
            {!user && (
              <Link
                to="/register"
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Get Started
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-semibold mb-2">Verified Jobs</h3>
              <p className="text-gray-600">All job listings are verified by our team</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <div className="text-4xl mb-4">🎯</div>
              <h3 className="text-xl font-semibold mb-2">Easy Application</h3>
              <p className="text-gray-600">Apply to jobs with just one click</p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-xl font-semibold mb-2">Direct Contact</h3>
              <p className="text-gray-600">Connect directly with employers</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start?</h2>
          {user ? (
            <p className="text-xl mb-8">Welcome back! Browse jobs now.</p>
          ) : (
            <>
              <p className="text-xl mb-8">Join thousands of job seekers and employers</p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Link
                  to="/register"
                  className="bg-accent text-primary px-8 py-3 rounded-lg font-semibold hover:bg-yellow-400 transition"
                >
                  Register as Job Seeker
                </Link>
                <Link
                  to="/register"
                  className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
                >
                  Register as Employer
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
