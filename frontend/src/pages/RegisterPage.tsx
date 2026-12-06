import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus, Check } from 'lucide-react';
import authService from '@services/authService';
import { useCourses } from '@hooks/useCourses';
import { ApiError } from '@services/apiClient';
import { Input, Label, Textarea } from '@components/ui/input';
import NotebookPage from '@components/NotebookPage';

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { courses, loading: fetchingCourses, error: courseError, refetch } = useCourses();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    dob: '',
    address: '',
    emergencyContact: '',
    courseIds: [] as number[],
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(null);
  };

  const toggleCourse = (id: number) => {
    setFormData((prev) => ({
      ...prev,
      courseIds: prev.courseIds.includes(id)
        ? prev.courseIds.filter((c) => c !== id)
        : [...prev.courseIds, id],
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Validation
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.courseIds.length === 0) {
      setError('Please select at least one course');
      setLoading(false);
      return;
    }

    try {
      const { confirmPassword, ...registerData } = formData;
      await authService.register(registerData);
      setSuccess(true);

      // Redirect to home after successful registration
      setTimeout(() => {
        navigate('/');
      }, 2000);
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <NotebookPage section="Student admissions">
      <div className="desk-columns enrollment">
        <section className="desk-intro">
          <p className="desk-tag">The school notebook</p>
          <h1>Join the school<span className="ink-stop">.</span></h1>
          <p className="desk-copy">Tell us a little about yourself and choose the classes you would like to take.</p>
        </section>
        <section className="paper-sheet">
        <div className="sheet-index"><span>Enrollment form</span><span>No. 02</span></div>
        <div className="sheet-title">
          <h2>Register<span aria-hidden="true">_</span></h2>
          <p>All fields are required.</p>
        </div>

        {error && <p role="alert" className="sheet-error">{error}</p>}
        {success && <p role="status" className="desk-tag mb-5">Registration successful! Redirecting to home page...</p>}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" name="name" value={formData.name} onChange={handleChange} required />
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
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
              />
            </div>
            <div>
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
                autoComplete="new-password"
              />
            </div>
            <div>
              <Label htmlFor="confirmPassword">Confirm Password</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
                autoComplete="new-password"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <Label htmlFor="dob">Date of Birth</Label>
              <Input id="dob" name="dob" type="date" value={formData.dob} onChange={handleChange} required />
            </div>
            <div>
              <Label htmlFor="emergencyContact">Emergency Contact</Label>
              <Input
                id="emergencyContact"
                name="emergencyContact"
                type="tel"
                value={formData.emergencyContact}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="address">Address</Label>
            <Textarea
              id="address"
              name="address"
              rows={2}
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <fieldset>
            <legend className="mb-2 text-sm">Select courses</legend>
            {fetchingCourses && <p role="status">Loading courses...</p>}
            {!fetchingCourses && courseError && <p role="alert" className="sheet-error">Could not load courses. <button type="button" className="ink-link" onClick={refetch}>Try again</button></p>}
            {!fetchingCourses && !courseError && !courses.length && <p>No courses available for enrollment.</p>}
            <div className="flex flex-wrap gap-2">
              {courses.map((course) => {
                const selected = formData.courseIds.includes(course.id);
                return (
                  <button
                    type="button"
                    key={course.id}
                    onClick={() => toggleCourse(course.id)}
                    aria-pressed={selected}
                    className="course-choice inline-flex items-center gap-1.5"
                  >
                    {selected && <Check className="h-3.5 w-3.5" />}
                    {course.name} — ₹{course.fees}/mo
                  </button>
                );
              })}
            </div>
          </fieldset>

          <button type="submit" className="sheet-submit" disabled={loading || success || !courses.length}>
            {loading ? 'Registering...' : 'Register'} <UserPlus size={17} aria-hidden="true" />
          </button>
        </form>

        <p className="sheet-register">
          Already have an account?{' '}
          <Link to="/login">Sign in</Link>
        </p>
        </section>
      </div>
    </NotebookPage>
  );
};

export default RegisterPage;
