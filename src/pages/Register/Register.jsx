import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MdPets } from 'react-icons/md';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiPhone } from 'react-icons/fi';
import { useAuthStore } from '../../store';
import { authAPI } from '../../services/api';
import { toast } from 'react-toastify';
import './Auth.css';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuthStore();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await authAPI.register(form);
      login(res.data.user, res.data.access_token);
      toast.success('Account created successfully! Welcome to FocoPet! 🐾');
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page" id="register-page">
      <div className="auth-page__container">
        <div className="auth-page__card">
          <div className="auth-page__header">
            <MdPets className="auth-page__icon" />
            <h1>Create Account</h1>
            <p>Join the FocoPet family today!</p>
          </div>

          <form onSubmit={handleSubmit} className="auth-page__form">
            <div className="auth-page__field">
              <label>Full Name</label>
              <div className="auth-page__input-wrapper">
                <FiUser className="auth-page__input-icon" />
                <input
                  type="text"
                  name="name"
                  className="input-field auth-page__input"
                  placeholder="Your name"
                  value={form.name}
                  onChange={handleChange}
                  required
                  id="register-name"
                />
              </div>
            </div>

            <div className="auth-page__field">
              <label>Email</label>
              <div className="auth-page__input-wrapper">
                <FiMail className="auth-page__input-icon" />
                <input
                  type="email"
                  name="email"
                  className="input-field auth-page__input"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  id="register-email"
                />
              </div>
            </div>

            <div className="auth-page__field">
              <label>Phone (optional)</label>
              <div className="auth-page__input-wrapper">
                <FiPhone className="auth-page__input-icon" />
                <input
                  type="tel"
                  name="phone"
                  className="input-field auth-page__input"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={handleChange}
                  id="register-phone"
                />
              </div>
            </div>

            <div className="auth-page__field">
              <label>Password</label>
              <div className="auth-page__input-wrapper">
                <FiLock className="auth-page__input-icon" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  className="input-field auth-page__input"
                  placeholder="Create a password"
                  value={form.password}
                  onChange={handleChange}
                  required
                  minLength={6}
                  id="register-password"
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
              id="register-submit"
            >
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <p className="auth-page__footer">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </div>
      </div>
    </main>
  );
}
