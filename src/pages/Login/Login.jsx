import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdPets } from 'react-icons/md';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import { useAuthStore } from '../../store';
import { authAPI } from '../../services/api';
import { toast } from 'react-toastify';
import './Auth.css';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.login({ email, password });
      login(res.data.user, res.data.access_token);
      toast.success(`Welcome back, ${res.data.user.name}!`);
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page" id="login-page">
      <div className="auth-page__container">
        <div className="auth-page__card">
          <div className="auth-page__header">
            <MdPets className="auth-page__icon" />
            <h1>Welcome Back</h1>
            <p>Sign in to your FocoPet account</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-page__form">
            <div className="auth-page__field">
              <label>Email</label>
              <div className="auth-page__input-wrapper">
                <FiMail className="auth-page__input-icon" />
                <input
                  type="email"
                  className="input-field auth-page__input"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  id="login-email"
                />
              </div>
            </div>

            <div className="auth-page__field">
              <label>Password</label>
              <div className="auth-page__input-wrapper">
                <FiLock className="auth-page__input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  className="input-field auth-page__input"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  id="login-password"
                />
                <button
                  type="button"
                  className="auth-page__toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg auth-page__submit"
              disabled={loading}
              id="login-submit"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="auth-page__footer">
            Don't have an account? <Link to="/register">Sign Up</Link>
          </p>

          <div className="auth-page__demo">
            <p>Demo accounts:</p>
            <small>Admin: admin@focopet.com / admin123</small>
            <small>Customer: keira@example.com / customer123</small>
          </div>
        </div>
      </div>
    </main>
  );
}
