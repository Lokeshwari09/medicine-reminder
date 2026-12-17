import { useEffect, useState } from 'react';
import { api } from './api.js';

// Loads the user's medicines and gives the actions used by both list pages
export function useMedicines() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function load() {
      try {
        setMedicines(await api('/medicines'));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  async function markTaken(id) {
    try {
      const updated = await api(`/medicines/${id}/taken`, { method: 'PATCH' });
      setMedicines((list) => list.map((m) => (m._id === id ? updated : m)));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(medicine) {
    if (!window.confirm(`Delete "${medicine.name}"?`)) return;
    try {
      await api(`/medicines/${medicine._id}`, { method: 'DELETE' });
      setMedicines((list) => list.filter((m) => m._id !== medicine._id));
      setError('');
    } catch (err) {
      setError(err.message);
    }
  }

  return { medicines, loading, error, markTaken, remove };
}
