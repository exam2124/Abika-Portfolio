# Abika J - AI & Data Science Portfolio

A premium, production-level portfolio website for Abika J, an Artificial Intelligence & Data Science student. This modern portfolio showcases technical skills, projects, research, and professional achievements with a focus on AI/ML identity.

## 🚀 Features

- **Modern UI/UX**: Built with React, Tailwind CSS, and Framer Motion
- **Responsive Design**: Fully responsive across all devices
- **Smooth Animations**: Elegant transitions and micro-interactions
- **Contact Form**: Functional contact form with MongoDB backend
- **Professional Content**: Showcases AI/ML projects, research, and achievements
- **SEO Optimized**: Meta tags and semantic HTML
- **Dark Mode Support**: Automatic dark/light theme switching

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI framework
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware

## 📁 Project Structure

```
Portfolio/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── ProjectCard.jsx
│   │   │   └── SkillBadge.jsx
│   │   ├── pages/           # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Research.jsx
│   │   │   ├── Internship.jsx
│   │   │   ├── Achievements.jsx
│   │   │   ├── Certifications.jsx
│   │   │   └── Contact.jsx
│   │   ├── App.jsx          # Main App component
│   │   ├── main.jsx         # Entry point
│   │   └── index.css        # Global styles
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
├── backend/                 # Node.js backend API
│   ├── server.js            # Express server
│   ├── package.json
│   └── .env.example
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd Portfolio
```

2. **Install frontend dependencies**
```bash
cd frontend
npm install
```

3. **Install backend dependencies**
```bash
cd ../backend
npm install
```

4. **Set up environment variables**
```bash
cd backend
cp .env.example .env
```

Edit the `.env` file with your MongoDB URI and other configurations:
```
MONGODB_URI=mongodb://localhost:27017/portfolio
PORT=5000
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

### Running the Application

1. **Start the backend server**
```bash
cd backend
npm run dev
```

2. **Start the frontend development server**
```bash
cd frontend
npm run dev
```

3. **Open your browser**
Navigate to `http://localhost:3000` to view the portfolio.

## 📱 Pages & Sections

### 1. Home/Hero
- Professional introduction with AI-focused tagline
- Call-to-action buttons for projects and contact
- Smooth animations and gradient backgrounds

### 2. About Me
- Professional summary and career objectives
- Educational background
- Areas of interest in AI/ML

### 3. Skills
- Categorized technical skills
- Programming languages, ML/Data Science tools
- Web development technologies

### 4. Projects
- GreenPulse AI (Agricultural analytics - 92% accuracy)
- PawConnect (Pet adoption platform)
- Project metrics and achievements

### 5. Research
- Blockchain beyond cryptocurrency
- AI tools in education study
- Research methodologies and findings

### 6. Internship
- Web Developer experience at Wander With Food
- Key responsibilities and achievements
- Technologies used

### 7. Achievements
- Mahatma Gandhi Merit Scholarship (multiple years)
- Academic excellence recognition
- Technical competition victories

### 8. Certifications
- Coursera certifications (Machine Learning, Deep Learning)
- LinkedIn Learning courses
- Professional development achievements

### 9. Contact
- Functional contact form
- Direct contact information
- Social media links

## 🎨 Design Features

- **Modern AI/tech aesthetic** with gradient backgrounds
- **Strong typography hierarchy** for professional presentation
- **Elegant animations** using Framer Motion
- **Recruiter-friendly layout** optimized for quick scanning
- **GitHub-style professionalism** throughout

## 🔧 Configuration

### Tailwind CSS Configuration
The project uses a custom Tailwind configuration with:
- Custom color palette (primary, secondary)
- Extended font families (Inter, JetBrains Mono)
- Custom animations and transitions
- Responsive breakpoints

### Environment Variables
- `MONGODB_URI`: MongoDB connection string
- `PORT`: Backend server port
- `FRONTEND_URL`: Frontend URL for CORS
- `NODE_ENV`: Environment mode

## 📦 Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to your hosting platform
3. Set environment variables if needed

### Backend (Heroku/Railway)
1. Deploy the backend folder
2. Set environment variables in your hosting platform
3. Ensure MongoDB is accessible (use MongoDB Atlas for cloud)

## 🤝 Contributing

This is a personal portfolio project. For suggestions or improvements, please create an issue or contact the developer.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Developer

**Abika J**
- B.Tech Artificial Intelligence and Data Science Student
- Email: abika969825@gmail.com
- LinkedIn: [linkedin.com/in/abika-jeyaraj-a8a789292](https://www.linkedin.com/in/abika-jeyaraj-a8a789292/)
- GitHub: [github.com/exam2124](https://github.com/exam2124)

---

Built with ❤️ using React, Node.js, and modern web technologies.
