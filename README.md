# Application Tracker

A modern job application tracking platform that helps you organize, monitor, and manage your job search from a single dashboard. Track applications through every stage of the hiring process with an intuitive Kanban board interface.

## 🌐 Live Demo

**Website:** https://ttyl-lake.vercel.app

---


<img width="1920" height="960" alt="image" src="https://github.com/user-attachments/assets/ca13bd31-cfaa-4483-b3e5-2c4b12466cf7" />


## ✨ Features

- 📋 **Kanban Board**
  - Organize applications across different hiring stages.


<img width="712" height="709" alt="image" src="https://github.com/user-attachments/assets/bc5e9db3-6d30-4e05-abee-5c81f14e4773" />


- 💼 **Comprehensive Job Tracking**
  - Company and position
  - Location and salary
  - Job posting URL
  - Application date
  - Notes and tags
  - Job description

<img width="1532" height="878" alt="image" src="https://github.com/user-attachments/assets/7ac9a478-2bb2-43d9-ae18-d74b4d204658" />


- 🔐 **Secure Authentication**
  - Email/password authentication with Better Auth
  - Persistent user sessions
  - Protected dashboard

- 📂 **Custom Boards**
  - Manage multiple job search campaigns
  - Organize applications efficiently

- 📱 **Responsive UI**
  - Optimized for desktop, tablet, and mobile devices

- ⚡ **Real-Time Experience**
  - Instant updates while managing applications

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| Framework | Next.js 16 |
| Frontend | React 19, TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| Backend | Next.js Server Actions & API Routes |
| Database | MongoDB + Mongoose |
| Authentication | Better Auth |
| UI Libraries | Radix UI |

---

## 🚀 Live Deployment

The application is deployed on **Vercel**.

**Production URL**

> https://ttyl-lake.vercel.app

---

## ⚙️ Local Development

### Prerequisites

- Node.js 18+
- npm
- MongoDB Atlas or a local MongoDB instance

### Installation

Clone the repository

```bash
git clone https://github.com/manindraaw3/ttyl.git
cd application_tracker
```

Install dependencies

```bash
npm install
```

Create a `.env.local` file

```env
MONGODB_URI=your_mongodb_connection_string

BETTER_AUTH_SECRET=your_secret_key

BETTER_AUTH_URL=http://localhost:3000
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
```

Run the development server

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

## 📁 Project Structure

```text
app/
├── api/
├── dashboard/
├── sign-in/
├── sign-up/
└── page.tsx

components/
├── ui/
├── kanban-board.tsx
├── job-application-card.tsx
└── create-job-dialog.tsx

lib/
├── actions/
├── auth/
├── hooks/
├── models/
├── db.ts
└── utils.ts

public/
scripts/
```

---

## 📦 Available Scripts

```bash
npm run dev         # Development server
npm run build       # Production build
npm start           # Production server
npm run lint        # Lint project
npm run seed:jobs   # Seed sample data
```

---

## 🔐 Authentication

The project uses **Better Auth** for secure authentication.

- Email & Password Sign Up
- Secure Sessions
- Protected Routes
- Authentication Middleware

---

## 💾 Data Model

### Job Application

Each application stores:

- Company
- Position
- Status
- Salary
- Location
- Job URL
- Notes
- Tags
- Description
- Application Date

### Board

Each user owns one or more Kanban boards containing multiple application columns.

### Columns

Examples include:

- Applied
- Interview
- Assessment
- Offer
- Rejected

---

## 🚀 Deployment

The application is production-ready and deployed on **Vercel**.

To deploy your own copy:

1. Fork this repository.
2. Import it into Vercel.
3. Configure the required environment variables.
4. Deploy.

Required environment variables:

```env
MONGODB_URI=
BETTER_AUTH_SECRET=
BETTER_AUTH_URL=
NEXT_PUBLIC_BETTER_AUTH_URL=
```

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome.

Feel free to open an issue or submit a pull request.

---

## 📄 License

This project is licensed under the MIT License.
