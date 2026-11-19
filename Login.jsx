import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FormInput from '../components/FormInput';
import Logo from '../components/Logo';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';
import { validateEmail } from '../utils/validation';
import '../styles/Auth.css';

function validate(values) {
  return {
    email: validateEmail(values.email),
    password: values.password ? '' : 'Enter your password.'
  };
}

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const { values, errors, handleChange, handleBlur, handleSubmit } = useForm({ email: '', password: '' }, validate);

  async function onValid() {
    setLoading(true);
    const result = await login(values.email, values.password);
    if (result.error) {
      setFormError(result.error);
      setLoading(false);
      return;
    }
    navigate('/home');
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <Link to="/" className="back-link">&larr; Back to home</Link>
        <Logo />
        <h1>Welcome back</h1>
        <p className="auth-subtitle">Log in to see people who share your interests.</p>

        <form onSubmit={handleSubmit(onValid)} noValidate>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <FormInput id="email" name="email" label="Email address" type="email" placeholder="name@example.com"
            autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} />
          <FormInput id="password" name="password" label="Password" type="password" placeholder="Your password"
            autoComplete="current-password" value={values.password} onChange={handleChange} onBlur={handleBlur} error={errors.password} />
          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Logging in...' : 'Log in'}
          </button>
        </form>

        <p className="auth-switch">New to MatchVerse? <Link to="/signup">Create an account</Link></p>
        <p className="auth-note">Demo app: accounts are stored only in this browser.</p>
      </div>
    </main>
  );
}

export default Login;
