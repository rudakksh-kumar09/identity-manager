# React Account Management Application

A simple React application that allows users to create and manage accounts with authentication functionality.

## 🚀 Features

- **User Registration** - Create new accounts with name, email, and password
- **User Login** - Secure authentication system
- **Account Dashboard** - View and edit profile information
- **Form Validation** - Client-side validation for all forms
- **Responsive Design** - Mobile-friendly Bootstrap interface
- **Error Handling** - Graceful error messages and user feedback

## 🛠️ Technologies Used

- **React** 18.2.0 - Frontend framework
- **React Router** 6.8.0 - Client-side routing  
- **Bootstrap** 5.2.3 - CSS framework for styling
- **LocalStorage** - Client-side data persistence
- **Context API** - State management for authentication

## 📦 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Steps to Run

1. **Clone/Download** the project files

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open browser** and navigate to:
   ```
   http://localhost:3000
   ```

## 🏗️ Project Structure

```
src/
├── components/           # React components
│   ├── Login.js         # Login page component
│   ├── Register.js      # Registration page component
│   └── Account.js       # Account dashboard component
├── context/             # Context providers
│   └── AuthContext.js   # Authentication context
├── App.js              # Main application component
└── index.js            # Application entry point
```

## 🎯 Usage

1. **Register** - Create a new account with name, email, and password
2. **Login** - Access your account with email and password  
3. **Manage Profile** - View and edit your account information

## 💾 Data Storage

This application uses localStorage for client-side data persistence. All user data is stored locally in the browser.





