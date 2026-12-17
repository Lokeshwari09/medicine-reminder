import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { api } from '../utils/api.js';

function validate({ name, email, password, confirm }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Name is required';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Enter a valid email';
  if (password.length < 6) errors.password = 'Use at least 6 characters';
  if (confirm !== password) errors.confirm = 'Passwords do not match';
  return errors;
}

export default function Register({ onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [saving, setSaving] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    setServerError('');
    if (Object.keys(found).length > 0) return;

    setSaving(true);
    try {
      const { name, email, password } = form;
      onLogin(await api('/auth/register', { method: 'POST', body: { name, email, password } }));
    } catch (err) {
      setServerError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h1>Create account</h1>
      {serverError && <p className="alert error" role="alert">{serverError}</p>}
      <FormField label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} autoComplete="name" />
      <FormField label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} autoComplete="email" />
      <FormField label="Password" name="password" type="password" value={form.password} onChange={handleChange} error={errors.password} autoComplete="new-password" />
      <FormField label="Confirm password" name="confirm" type="password" value={form.confirm} onChange={handleChange} error={errors.confirm} autoComplete="new-password" />
      <button type="submit" className="button" disabled={saving}>{saving ? 'Creating…' : 'Register'}</button>
      <p>Already have an account? <Link to="/login">Log in</Link></p>
    </form>
  );
}
