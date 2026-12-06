import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider } from '@/contexts/AuthContext';

// Layout
import Layout from '@components/Layout';
import ProtectedRoute from '@components/ProtectedRoute';
import NotebookPage from '@components/NotebookPage';

// Pages
import HomePage from '@pages/HomePage';
import LoginPage from '@pages/LoginPage';
import RegisterPage from '@pages/RegisterPage';

function AccountPreview({ title }: { title: string }) {
  return (
    <NotebookPage section="School portal">
      <section className="account-note paper-sheet">
        <p className="desk-tag mb-4">Coming soon</p>
        <h1>{title}</h1>
        <p className="desk-copy my-4">This section of the school notebook is not available yet.</p>
        <Link to="/" className="ink-link">Return to the school prospectus</Link>
      </section>
    </NotebookPage>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Protected routes - require authentication */}
            <Route
              path="/profile"
              element={
                <ProtectedRoute>
                  <AccountPreview title="My profile" />
                </ProtectedRoute>
              }
            />
            <Route
              path="/my-courses"
              element={
                <ProtectedRoute>
                  <AccountPreview title="My courses" />
                </ProtectedRoute>
              }
            />

            {/* Admin routes - require admin role */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute requireAdmin>
                  <AccountPreview title="Admin dashboard" />
                </ProtectedRoute>
              }
            />

            {/* Catch all - redirect to home */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
