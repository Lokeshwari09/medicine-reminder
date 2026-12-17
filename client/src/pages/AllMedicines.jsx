import { Link } from 'react-router-dom';
import MedicineCard from '../components/MedicineCard.jsx';
import { useMedicines } from '../utils/useMedicines.js';
import { useNow } from '../utils/useNow.js';

export default function AllMedicines() {
  const { medicines, loading, error, markTaken, remove } = useMedicines();
  const now = useNow();

  if (loading) return <p>Loading…</p>;

  return (
    <>
      <div className="page-head">
        <h1>All medicines</h1>
        <Link className="button" to="/medicines/new">+ Add Medicine</Link>
      </div>

      {error && <p className="alert error" role="alert">{error}</p>}
      {medicines.length === 0 && !error && <p className="card">You have not added any medicines yet.</p>}

      {medicines.map((medicine) => (
        <MedicineCard key={medicine._id} medicine={medicine} now={now} showDate onTaken={markTaken} onDelete={remove} />
      ))}
    </>
  );
}
