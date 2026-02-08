import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import ClaimUpload from "./components/ClaimUpload";
import UserDashboard from "./components/UserDashboard";
import AdminDashboard from "./components/AdminDashboard";
import AgentDashboard from "./components/AgentDashboard";
import AITestPage from "./components/AITestPage";
import ViewClaim from "./components/ViewClaim";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes - Any authenticated user */}
        <Route path="/upload" element={
          <ProtectedRoute>
            <ClaimUpload />
          </ProtectedRoute>
        } />

        {/* Claim Detail View */}
        <Route path="/claim/:id" element={
          <ProtectedRoute>
            <ViewClaim />
          </ProtectedRoute>
        } />

        {/* AI Test Page */}
        <Route path="/ai-test" element={
          <ProtectedRoute>
            <AITestPage />
          </ProtectedRoute>
        } />

        {/* Protected Routes - User only */}
        <Route path="/dashboard" element={
          <ProtectedRoute requiredRole="user">
            <UserDashboard />
          </ProtectedRoute>
        } />

        {/* Protected Routes - Agent only */}
        <Route path="/agent" element={
          <ProtectedRoute requiredRole="agent">
            <AgentDashboard />
          </ProtectedRoute>
        } />

        {/* Protected Routes - Admin only */}
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="admin">
            <AdminDashboard />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;