# MERN Stack Job Portal - Complete Setup Guide

A full-stack job portal application built with MongoDB, Express.js, React, and Node.js.

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Project Structure](#project-structure)
3. [MongoDB Atlas Setup](#mongodb-atlas-setup)
4. [Backend Setup](#backend-setup)
5. [Frontend Setup](#frontend-setup)
6. [Running the Application](#running-the-application)
7. [Features](#features)
8. [API Endpoints](#api-endpoints)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download](https://git-scm.com/)
- **VS Code** (recommended) - [Download](https://code.visualstudio.com/)

### Verify Installation

Open a terminal and run:
```bash
node --version
npm --version
git --version
```

---

## Project Structure

```
job-portal/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── jobController.js
│   │   ├── applicationController.js
│   │   └── userController.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Job.js
│   │   └── Application.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── jobs.js
│   │   ├── applications.js
│   │   └── users.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── api/
│   │   │   └── client.js
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Jobs.jsx
│   │   │   ├── JobDetails.jsx
│   │   │   ├── PostJob.jsx
│   │   │   ├── MyApplications.jsx
│   │   │   ├── Applications.jsx
│   │   │   └── Profile.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── package.json
│   └── .env.example
└── README.md
```

---

## MongoDB Atlas Setup

### Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Click **Sign Up** and create a free account
3. Verify your email

### Step 2: Create a Cluster

1. Log in to MongoDB Atlas
2. Click **Create a Deployment** → Select **M0 Free** tier
3. Choose your cloud provider (AWS recommended) and region
4. Click **Create Cluster** (takes 2-3 minutes)

### Step 3: Create Database User

1. In the left sidebar, click **Database Access**
2. Click **Add New Database User**
3. Choose **Password** authentication
4. Set Username: `jobportal_user`
5. Set Password: `YourSecurePassword123` (copy this)
6. Click **Add User**

### Step 4: Configure Network Access

1. In the left sidebar, click **Network Access**
2. Click **Add IP Address**
3. Select **Allow Access from Anywhere** (for development)
4. Click **Confirm**

### Step 5: Get Connection String

1. Click **Clusters** in the left sidebar
2. Click **Connect** on your cluster
3. Select **Drivers** → Choose **Node.js**
4. Copy the connection string
5. Replace `<username>` with `jobportal_user`
6. Replace `<password>` with your password
7. The URL should look like: `mongodb+srv://jobportal_user:YourSecurePassword123@cluster0.xxxxx.mongodb.net/job_portal`

---

## Backend Setup

### Step 1: Navigate to Backend Directory

Open VS Code and open a terminal (Terminal → New Terminal):

```bash
cd backend
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages listed in `package.json`:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- cors
- dotenv
- express-validator
- nodemon

### Step 3: Create Environment File

1. In the `backend` folder, create a new file named `.env`
2. Copy the content from `.env.example`:

```
PORT=5000
MONGODB_URI=mongodb+srv://jobportal_user:YourSecurePassword123@cluster0.xxxxx.mongodb.net/job_portal
JWT_SECRET=your_super_secret_jwt_key_here_change_this_12345678
NODE_ENV=development
```

3. Replace the values:
   - `MONGODB_URI`: Use your MongoDB connection string from Step 5 above
   - `JWT_SECRET`: Keep as is or generate your own secret (use `openssl rand -base64 32` if available)

### Step 4: Test Backend

In the `backend` terminal, run:

```bash
npm run dev
```

You should see:
```
Server running on http://localhost:5000
MongoDB connected successfully
```

Test the health endpoint by opening in your browser:
```
http://localhost:5000/api/health
```

You should see: `{"message":"Server is running"}`

**Leave this terminal running!**

---

## Frontend Setup

### Step 1: Open New Terminal in VS Code

In VS Code, open a new terminal (Terminal → New Terminal or Ctrl+Shift+`)

### Step 2: Navigate to Frontend Directory

```bash
cd frontend
```

### Step 3: Install Dependencies

```bash
npm install
```

This installs React, React Router, Axios, Tailwind CSS, and Vite.

### Step 4: Create Environment File

1. In the `frontend` folder, create a new file named `.env`
2. Copy the content from `.env.example`:

```
VITE_API_BASE_URL=http://localhost:5000/api
```

### Step 5: Start Frontend Development Server

In the frontend terminal, run:

```bash
npm run dev
```

You should see:
```
  VITE v4.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
```

---

## Running the Application

### Terminal Setup

You should have **2 terminals open**:

1. **Terminal 1 (Backend)**
   ```bash
   cd backend
   npm run dev
   ```
   Running on: `http://localhost:5000`

2. **Terminal 2 (Frontend)**
   ```bash
   cd frontend
   npm run dev
   ```
   Running on: `http://localhost:5173` or `http://localhost:3000`

### Access the Application

1. Open your browser and go to:
   ```
   http://localhost:5173
   ```
   (or the URL shown in your terminal)

2. You should see the **Job Portal** homepage

### Testing the Application

#### As a Job Seeker:
1. Click **Register**
2. Fill in details and select **Job Seeker** as role
3. Click **Register**
4. Browse jobs on the **Jobs** page
5. Click on a job and **Apply Now**
6. View your applications on **My Applications** page
7. Update your profile on **Profile** page

#### As an Employer:
1. Click **Register**
2. Fill in details and select **Employer** as role
3. Click **Register**
4. Click **Post Job**
5. Fill in job details and click **Post Job**
6. View applicants in **Applications** page
7. Update application status (Review, Shortlist, Accept, Reject)
8. Update company info on **Profile** page

---

## Features

### ✅ Implemented Features

1. **User Authentication**
   - Registration (Job Seeker / Employer)
   - Login with JWT tokens
   - Password hashing with bcryptjs
   - Protected routes

2. **Job Listings**
   - Browse all active jobs
   - Search jobs by title, description, company
   - Filter by location, job type
   - Pagination support
   - Job details page

3. **Job Management (Employers)**
   - Post new jobs
   - Edit job postings
   - Delete job postings
   - View all their job postings
   - Track application count

4. **Job Applications**
   - Apply for jobs with cover letter
   - View my applications (Job Seekers)
   - Withdraw applications
   - View all applications (Employers)
   - Update application status (Applied → Reviewing → Shortlisted → Accepted/Rejected)

5. **User Profiles**
   - Edit personal information
   - Job Seeker: Add skills, experience, education
   - Employer: Add company information
   - View profile

6. **Responsive Design**
   - Mobile-friendly interface
   - Tailwind CSS styling
   - Works on all devices

---

## API Endpoints

### Authentication (`/api/auth`)
- `POST /register` - Register new user
- `POST /login` - Login user
- `GET /me` - Get current user (requires token)

### Jobs (`/api/jobs`)
- `GET /` - Get all jobs with filters
- `GET /:id` - Get single job
- `POST /` - Post new job (employer only)
- `PUT /:id` - Update job (employer only)
- `DELETE /:id` - Delete job (employer only)
- `GET /employer/my-jobs` - Get employer's jobs

### Applications (`/api/applications`)
- `POST /` - Apply for job (job seeker only)
- `GET /my-applications` - Get my applications (job seeker)
- `DELETE /:applicationId` - Withdraw application (job seeker)
- `GET /job/:jobId` - Get applications for a job (employer)
- `PUT /:applicationId` - Update application status (employer)
- `GET /employer/all-applications` - Get all applications (employer)

### Users (`/api/users`)
- `GET /profile/me` - Get current user profile
- `PUT /profile` - Update profile
- `GET /:id` - Get public user profile
- `GET /search/employers` - Search employers
- `GET /search/job-seekers` - Search job seekers

---

## Troubleshooting

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# On Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Issue: "Cannot find module 'mongoose'"
**Solution:**
```bash
cd backend
npm install
```

### Issue: "MongoDB connection error"
**Solution:**
1. Check your connection string in `.env`
2. Verify username and password are correct
3. Check IP address is whitelisted in MongoDB Atlas
4. Ensure database name is included in URL

### Issue: "CORS error" or "Network error"
**Solution:**
1. Ensure backend is running on port 5000
2. Check `VITE_API_BASE_URL` in frontend `.env`
3. Verify the API URL is correct: `http://localhost:5000/api`

### Issue: Frontend not connecting to backend
**Solution:**
1. In frontend `.env`, verify:
   ```
   VITE_API_BASE_URL=http://localhost:5000/api
   ```
2. Restart both servers
3. Clear browser cache (Ctrl+Shift+Delete)

### Issue: "Cannot POST /api/auth/register"
**Solution:**
1. Ensure backend server is running
2. Check backend is listening on port 5000
3. Verify API routes are correctly set up

### Issue: Applications not loading
**Solution:**
1. Check browser console for errors (F12)
2. Verify authentication token is saved in localStorage
3. Check backend logs for API errors
4. Ensure MongoDB is connected

---

## Building for Production

### Build Backend
Backend runs as-is in production with Node.js

### Build Frontend
```bash
cd frontend
npm run build
```

This creates a `dist` folder with optimized production build.

---

## Environment Variables Summary

### Backend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| MONGODB_URI | MongoDB connection string | mongodb+srv://... |
| JWT_SECRET | Secret for JWT tokens | secretkey123 |
| NODE_ENV | Environment | development |

### Frontend (.env)
| Variable | Description | Example |
|----------|-------------|---------|
| VITE_API_BASE_URL | Backend API URL | http://localhost:5000/api |

---

## Additional Resources

- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Documentation](https://vitejs.dev)

---

## Support

For issues or questions:
1. Check the Troubleshooting section
2. Review API endpoint documentation
3. Check browser console (F12) for errors
4. Check terminal logs for backend errors

---

## License

This project is open source and available for educational purposes.

---

**Happy coding! 🚀**
