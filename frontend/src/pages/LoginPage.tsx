import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowRight, CornerDownLeft, KeyRound } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import { ApiError } from '@services/apiClient';
import { Input, Label } from '@components/ui/input';
import guitarStudy from './guitar-study.svg';
import NotebookPage from '@components/NotebookPage';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const from = (location.state as { from?: { pathname?: string } } | null)?.from?.pathname || '/';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      await login(formData.email, formData.password);
      navigate(from, { replace: true });
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <NotebookPage section="School portal">
      <div className="desk-columns">
        <section className="desk-intro">
          <p className="desk-tag">The school notebook</p>
          <h1>The practice <br />room<span className="ink-stop">.</span></h1>
          <p className="desk-copy">A space for music, dance, and the joy of learning. Pick up where you left off.</p>
          <figure className="instrument-study">
            <img src={guitarStudy} alt="" width="420" height="156" />
            <figcaption>Fig. 01 &nbsp;/&nbsp; Acoustic guitar study</figcaption>
          </figure>
        </section>
        <section className="paper-sheet" aria-labelledby="login-heading">
        <div className="sheet-index"><span>Account access</span><span>No. 01</span></div>
        <div className="sheet-title">
          <KeyRound size={20} aria-hidden="true" />
          <h2 id="login-heading">Welcome back<span aria-hidden="true">_</span></h2>
          <p>Sign in to your school account.</p>
            </div>

        {error && <p role="alert" className="sheet-error">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
              autoComplete="email"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              placeholder="••••••••"
            />
          </div>

          <button type="submit" className="sheet-submit" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign in'} <CornerDownLeft size={17} aria-hidden="true" />
          </button>
        </form>

        <p className="sheet-register">
          New to the school?{' '}
          <Link to="/register">Register <ArrowRight size={14} aria-hidden="true" /></Link>
        </p>
        </section>
      </div>
    </NotebookPage>
  );
};

export default LoginPage;
