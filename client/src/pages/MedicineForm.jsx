import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { api } from '../utils/api.js';
import { dateOnly, localDate } from '../utils/reminder.js';

function validate({ name, dosage, date, time }) {
  const errors = {};
  if (!name.trim()) errors.name = 'Medicine name is required';
  if (!dosage.trim()) errors.dosage = 'Dosage is required';
  if (!date) errors.date = 'Date is required';
  if (!time) errors.time = 'Time is required';
  return errors;
}

// The same page is used to add and to edit
export default function MedicineForm() {
  const { id } = useParams();
  const editing = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '', dosage: '', date: localDate(new Date()), time: '', notes: '', status: 'Pending',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(editing);
  const [loadFailed, setLoadFailed] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!editing) return;

    async function load() {
      try {
        const { name, dosage, date, time, notes, status } = await api(`/medicines/${id}`);
        setForm({ name, dosage, date: dateOnly(date), time, notes: notes || '', status });
      } catch (err) {
        setServerError(err.message);
        setLoadFailed(true);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id, editing]);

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
      await api(editing ? `/medicines/${id}` : '/medicines', {
        method: editing ? 'PUT' : 'POST',
        body: form,
      });
      navigate('/');
    } catch (err) {
      setServerError(err.message);
      setSaving(false);
    }
  }

  if (loading) return <p>Loading…</p>;

  return (
    <form className="card form" onSubmit={handleSubmit} noValidate>
      <h1>{editing ? 'Edit medicine' : 'Add medicine'}</h1>
      {serverError && <p className="alert error" role="alert">{serverError}</p>}

      <FormField label="Medicine name" name="name" value={form.name} onChange={handleChange} error={errors.name} maxLength={100} />
      <FormField label="Dosage" name="dosage" value={form.dosage} onChange={handleChange} error={errors.dosage} placeholder="1 tablet or 5 ml" maxLength={50} />
      <FormField label="Date" name="date" type="date" value={form.date} onChange={handleChange} error={errors.date} />
      <FormField label="Time" name="time" type="time" value={form.time} onChange={handleChange} error={errors.time} />
      <FormField label="Notes (optional)" name="notes" as="textarea" rows={3} value={form.notes} onChange={handleChange} placeholder="after food" maxLength={200} />

      {editing && (
        <FormField label="Status" name="status" as="select" value={form.status} onChange={handleChange}>
          <option value="Pending">Pending</option>
          <option value="Taken">Taken</option>
        </FormField>
      )}

      <div className="actions">
        <button type="submit" className="button" disabled={saving || loadFailed}>{saving ? 'Saving…' : 'Save'}</button>
        <button type="button" className="button secondary" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  );
}
