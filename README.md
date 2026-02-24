# Student Feedback Management System - Frontend

A professional, responsive React-based frontend for managing student feedback. Features distinct Admin and Student workflows with role-based access control.

## 🚀 Features

- **Authentication**: Secure Login and Registration for both Admins and Students.
- **Role-Based Access**: Protected routes for Admin and Student dashboards.
- **Admin Dashboard**:
  - Dynamic Form Builder (Create forms with Rating, MCQ, and Text questions).
  - Manage Forms (List, Delete).
  - View Student Responses with detailed breakdown.
- **Student Dashboard**:
  - View available feedback forms.
  - Submit responses once (duplicate prevention).
  - Visual status tracking (Submitted/Open).
- **Responsive UI**: Built with Tailwind CSS for mobile and desktop compatibility.

## 🛠️ Tech Stack

- **React** (Vite)
- **Tailwind CSS** (Styling)
- **React Router DOM** (Navigation)
- **Lucide React** (Icons)
- **Context API** (State Management)
- **LocalStorage** (Mock Database)

## 📁 Project Structure

```text
src/
  ├── components/       # Reusable UI components & Layouts
  ├── context/          # AuthContext for global state
  ├── pages/
  │   ├── Admin/        # Admin-specific pages (Dashboard, Form Builder)
  │   ├── Student/      # Student-specific pages (Feedback submission)
  │   └── Auth/         # Login & Register
  ├── services/         # Mock API & Auth logic
  ├── App.jsx           # Main routing configuration
  └── main.jsx          # Entry point
```

## ⚙️ Setup Instructions

1. **Clone the repository**:
   ```bash
   git clone <repo-url>
   cd Fsad
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Access the application**:
   Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📝 Mock Credentials

Since this is a mock frontend using `localStorage`, you can register any account. To test role-based features:
- Register an account with **Role: Admin** to access management features.
- Register an account with **Role: Student** to submit feedback.
