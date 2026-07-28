# 💼 MERN Stack Job Portal

A modern, full-stack job portal application built with MongoDB, Express.js, React, and Node.js. Connect job seekers with employers and manage applications seamlessly.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Node](https://img.shields.io/badge/node-%3E%3D14.0.0-brightgreen)

---

## 📸 Features

### For Job Seekers
- 🔐 Create account and profile
- 🔍 Search and filter job listings
- 📝 Apply for jobs with cover letter
- 📊 Track application status
- ⭐ Manage skills and experience
- 📄 Complete profile with resume/CV

### For Employers
- 🏢 Create company profile
- 📰 Post and manage job listings
- 👥 View all applications
- ✅ Update application status
- 📊 Track applications per job
- 🎯 Filter and manage candidates

### General Features
- 🔐 JWT-based authentication
- 🎨 Responsive design (mobile, tablet, desktop)
- ⚡ Fast performance
- 🛡️ Secure password hashing
- 📱 Mobile-optimized UI
- 🎯 Advanced filtering and search

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - Database ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Axios** - HTTP client
- **Tailwind CSS** - Styling
- **Context API** - State management

---

## 🚀 Quick Start

### Prerequisites
- Node.js v14+ ([Download](https://nodejs.org/))
- MongoDB Atlas account (Free tier available)
- Git

### 5-Minute Setup

**For detailed setup instructions, see [QUICK_START.md](QUICK_START.md)**

```bash
# 1. Clone or extract the project
cd job-portal

# 2. Backend setup
cd backend
npm install
# Create .env file with your MongoDB URI
npm run dev

# 3. Frontend setup (new terminal)
cd frontend
npm install
# Create .env file
npm run dev

# 4. Open http://localhost:5173 in browser
```

**For step-by-step instructions → [SETUP_GUIDE.md](SETUP_GUIDE.md)**

---

## 📁 Project Structure

```
job-portal/
├── backend/
│   ├── controllers/          # Business logic
│   ├── models/              # Database schemas
│   ├── routes/              # API endpoints
│   ├── middleware/          # Auth middleware
│   ├── server.js            # Entry point
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── context/         # Auth context
│   │   ├── api/             # API client
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   └── App.jsx          # Main app
│   ├── index.html
│   ├── package.json
│   └── .env.example
├── SETUP_GUIDE.md           # Detailed setup
├── QUICK_START.md           # Quick setup
└── README.md                # This file
```

---

## 🔌 API Endpoints

### Authentication
```
POST   /api/auth/register        - Register new user
POST   /api/auth/login           - Login user
GET    /api/auth/me              - Get current user
```

### Jobs
```
GET    /api/jobs                 - Get all jobs (with filters)
GET    /api/jobs/:id             - Get single job
POST   /api/jobs                 - Create job (employer)
PUT    /api/jobs/:id             - Update job (employer)
DELETE /api/jobs/:id             - Delete job (employer)
GET    /api/jobs/employer/my-jobs - Get employer's jobs
```

### Applications
```
POST   /api/applications                    - Apply for job
GET    /api/applications/my-applications    - Get my applications
DELETE /api/applications/:applicationId     - Withdraw application
GET    /api/applications/job/:jobId         - Get job applications (employer)
PUT    /api/applications/:applicationId     - Update status (employer)
GET    /api/applications/employer/all-applications - Get all applications (employer)
```

### Users
```
GET    /api/users/profile/me     - Get profile
PUT    /api/users/profile        - Update profile
GET    /api/users/:id            - Get public profile
GET    /api/users/search/employers       - Search employers
GET    /api/users/search/job-seekers    - Search job seekers
```

---

## 👤 User Roles

### Job Seeker
- Register as job seeker
- Browse and search jobs
- Apply for jobs
- Manage applications
- Update profile with skills/experience

### Employer
- Register as employer
- Post job listings
- Manage posted jobs
- View and update applications
- Update company profile

---

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. User registers/logs in
2. Server issues JWT token
3. Token stored in localStorage
4. Token sent with every request
5. Backend validates token
6. Protected routes require valid token

---

## 📊 Database Schema

### User
```javascript
{
  firstName, lastName, email, password (hashed),
  phone, role (job_seeker/employer),
  skills, experience, education,         // For job seekers
  companyName, companyDescription        // For employers
}
```

### Job
```javascript
{
  title, description, company, location,
  jobType (Full-time/Part-time/Contract/Internship),
  salary {min, max, currency},
  skills, experience,
  postedBy (employer ID),
  applicationCount, status
}
```

### Application
```javascript
{
  jobId, applicantId,
  coverLetter, resume,
  status (Applied/Reviewing/Shortlisted/Accepted/Rejected),
  appliedAt, updatedAt
}
```

---

## 🔄 Workflow

### Job Seeker Flow
```
Register → Complete Profile → Browse Jobs → Apply → Track Applications
```

### Employer Flow
```
Register → Complete Company Profile → Post Jobs → Review Applications → Manage Status
```

---

## 🎨 UI/UX Highlights

- **Responsive Design** - Works on all devices
- **Intuitive Navigation** - Easy to use interface
- **Color Scheme** - Professional blue theme
- **Loading States** - User feedback
- **Error Handling** - Clear error messages
- **Mobile Menu** - Hamburger menu for mobile

---

## ⚙️ Configuration

### Backend .env
```
PORT=5000
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### Frontend .env
```
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 🚀 Deployment

### Deploy Backend (Heroku/Railway/Render)
```bash
cd backend
npm install
# Push to Git repository
# Connect to deployment platform
```

### Deploy Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy dist folder
```

---

## 🐛 Troubleshooting

| Issue | Solution |
|-------|----------|
| Port already in use | Change PORT in .env or kill process |
| MongoDB connection error | Verify connection string and IP whitelist |
| CORS error | Check VITE_API_BASE_URL in frontend .env |
| Can't register | Ensure backend is running |
| Blank page | Clear browser cache and refresh |

For more help → See [SETUP_GUIDE.md](SETUP_GUIDE.md#troubleshooting)

---

## 📝 Development

### Start Development Servers
```bash
# Terminal 1 - Backend
cd backend && npm run dev

# Terminal 2 - Frontend
cd frontend && npm run dev
```

### Build for Production
```bash
# Frontend
cd frontend
npm run build

# Backend runs as-is with Node.js
```

---

## 📚 Learning Resources

- [MERN Stack Tutorial](https://www.freecodecamp.org/)
- [MongoDB Documentation](https://docs.mongodb.com/)
- [Express.js Guide](https://expressjs.com/)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)

---

## 📋 Checklist

- [x] User authentication (JWT)
- [x] Job management (CRUD)
- [x] Application tracking
- [x] Profile management
- [x] Search and filtering
- [x] Responsive design
- [x] Error handling
- [x] API endpoints
- [x] Database models
- [x] Setup documentation

---

## 🤝 Contributing

This is an educational project. Feel free to fork, modify, and improve!

## 📄 License

MIT License - Feel free to use for personal and commercial projects.

---

## 💡 Future Enhancements

- Email notifications
- Advanced analytics
- File upload for resumes
- Interview scheduling
- Salary calculator
- User reviews/ratings
- Job bookmarks/favorites
- Real-time chat
- Social login (Google, GitHub)

---

## 📧 Support

For questions or issues:
1. Read the setup guide
2. Check troubleshooting section
3. Review API documentation
4. Check browser console for errors (F12)

---

## 🎯 Use Cases

- **For Job Seekers** - Find jobs, apply, track applications
- **For Employers** - Post jobs, review applications, hire
- **For Platforms** - Build your own job board
- **For Learning** - Learn MERN stack development
- **For Portfolio** - Showcase full-stack development

---

## ⭐ Key Features

✅ Complete MERN stack  
✅ JWT authentication  
✅ MongoDB database  
✅ RESTful API  
✅ Responsive UI  
✅ Production-ready code  
✅ Comprehensive documentation  

---

## 🚀 Ready to Start?

1. Follow [QUICK_START.md](QUICK_START.md) for 5-minute setup
2. Or read [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions
3. Test the application
4. Start customizing!

---

**Built with ❤️ for developers**

[⬆ back to top](#-mern-stack-job-portal)
