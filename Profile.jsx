import { useState } from 'react';
import FormInput from '../components/FormInput';
import InterestPicker from '../components/InterestPicker';
import { useAuth } from '../context/AuthContext';
import { useForm } from '../hooks/useForm';
import { validateName, validateAge } from '../utils/validation';
import '../styles/Auth.css';
import '../styles/Home.css';

function validate(values) {
  return {
    name: validateName(values.name),
    age: validateAge(values.age),
    interests: values.interests.length > 0 ? '' : 'Keep at least one interest.'
  };
}

function Profile() {
  const { user, updateProfile } = useAuth();
  const [saved, setSaved] = useState(false);
  const { values, errors, setValue, handleChange, handleBlur, handleSubmit } = useForm(
    { name: user.name, age: String(user.age), interests: user.interests }, validate
  );

  function onValid() {
    updateProfile({ name: values.name.trim(), age: Number(values.age), interests: values.interests });
    setSaved(true);
  }

  return (
    <main className="dashboard profile-page">
      <h1>Your profile</h1>
      <p className="profile-intro">Changing your interests changes who shares them with you on the Discover page.</p>

      <form className="profile-form" onSubmit={handleSubmit(onValid)} noValidate onChange={() => setSaved(false)}>
        <div className="form-row">
          <FormInput id="name" name="name" label="Full name" value={values.name} onChange={handleChange} onBlur={handleBlur} error={errors.name} />
          <FormInput id="age" name="age" label="Age" type="number" min="18" max="100" value={values.age} onChange={handleChange} onBlur={handleBlur} error={errors.age} />
        </div>
        <div className="field">
          <label htmlFor="email-ro">Email (cannot be changed)</label>
          <div className="input-wrap"><input id="email-ro" value={user.email} readOnly /></div>
        </div>
        <InterestPicker selected={values.interests} onChange={(list) => { setValue('interests', list); setSaved(false); }} error={errors.interests} />
        <button type="submit" className="btn btn-primary">Save changes</button>
        {saved && <p className="save-ok" role="status">Changes saved.</p>}
      </form>
    </main>
  );
}

export default Profile;
