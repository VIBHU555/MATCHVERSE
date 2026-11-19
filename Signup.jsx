import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import FormInput from '../components/FormInput';
import Logo from '../components/Logo';
import InterestPicker from '../components/InterestPicker';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';
import { validateName, validateAge, validateEmail, validatePassword } from '../utils/validation';
import '../styles/Auth.css';

function validate(values) {
  return {
    name: validateName(values.name),
    age: validateAge(values.age),
    email: validateEmail(values.email),
    password: validatePassword(values.password),
    confirm: values.confirm === values.password ? '' : 'Passwords do not match.',
    gender: values.gender ? '' : 'Select an option.',
    interests: values.interests.length > 0 ? '' : 'Choose at least one interest so we can find shared interests.'
  };
}

const initialValues = { name: '', age: '', email: '', password: '', confirm: '', gender: '', interests: [] };

function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [formError, setFormError] = useState('');
  const [loading, setLoading] = useState(false);
  const { values, errors, setValue, handleChange, handleBlur, handleSubmit } = useForm(initialValues, validate);

  async function onValid() {
    setLoading(true);
    const result = await signup(values);
    if (result.error) {
      setFormError(result.error);
      setLoading(false);
      return;
    }
    navigate('/home');
  }

  return (
    <main className="auth-page">
      <div className="auth-card auth-card-wide">
        <Link to="/" className="back-link">&larr; Back to home</Link>
        <Logo />
        <h1>Create your account</h1>
        <p className="auth-subtitle">Pick your interests and we will highlight who shares them.</p>

        <form onSubmit={handleSubmit(onValid)} noValidate>
          {formError && <p className="form-error" role="alert">{formError}</p>}
          <div className="form-row">
            <FormInput id="name" name="name" label="Full name" placeholder="Your name" autoComplete="name"
              value={values.name} onChange={handleChange} onBlur={handleBlur} error={errors.name} />
            <FormInput id="age" name="age" label="Age" type="number" min="18" max="100" placeholder="18 or over"
              value={values.age} onChange={handleChange} onBlur={handleBlur} error={errors.age} />
          </div>

          <FormInput id="email" name="email" label="Email address" type="email" placeholder="name@example.com"
            autoComplete="email" value={values.email} onChange={handleChange} onBlur={handleBlur} error={errors.email} />

          <div className="form-row">
            <FormInput id="password" name="password" label="Password" type="password" autoComplete="new-password"
              hint="At least 8 characters, with a letter and a number." value={values.password}
              onChange={handleChange} onBlur={handleBlur} error={errors.password} />
            <FormInput id="confirm" name="confirm" label="Confirm password" type="password" autoComplete="new-password"
              value={values.confirm} onChange={handleChange} onBlur={handleBlur} error={errors.confirm} />
          </div>

          <div className="field">
            <label htmlFor="gender">Gender</label>
            <select id="gender" name="gender" value={values.gender} onChange={handleChange} onBlur={handleBlur}
              aria-invalid={errors.gender ? 'true' : 'false'}>
              <option value="">Select one</option>
              <option value="Woman">Woman</option>
              <option value="Man">Man</option>
              <option value="Non-binary">Non-binary</option>
              <option value="Prefer not to say">Prefer not to say</option>
            </select>
            {errors.gender && <p className="field-error" role="alert">{errors.gender}</p>}
          </div>

          <InterestPicker selected={values.interests} onChange={(list) => setValue('interests', list)} error={errors.interests} />

          <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <p className="auth-switch">Already registered? <Link to="/login">Log in</Link></p>
        <p className="auth-note">By joining you confirm you are 18 or over. Demo app: your details are stored only in this browser, and your password is saved in a scrambled (hashed) form, not as plain text.</p>
      </div>
    </main>
  );
}

export default Signup;
