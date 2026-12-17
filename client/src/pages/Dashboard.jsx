import { Link } from 'react-router-dom';
import MedicineCard from '../components/MedicineCard.jsx';
import { dateOnly, formatTime, getReminderLabel, localDate } from '../utils/reminder.js';
import { useMedicines } from '../utils/useMedicines.js';
import { useNow } from '../utils/useNow.js';

export default function Dashboard() {
  const { medicines, loading, error, markTaken, remove } = useMedicines();
  const now = useNow();
  const today = localDate(now);

  // The API already sorts by date and time
  const todays = medicines.filter((m) => dateOnly(m.date) === today);
  const earlierMissed = medicines.filter(
    (m) => dateOnly(m.date) < today && getReminderLabel(m, now) === 'Missed'
  );
  // Includes a late-night dose that is still due just after midnight
  const due = medicines.filter((m) => getReminderLabel(m, now) === 'Due Now');
  const earlierDue = due.filter((m) => dateOnly(m.date) < today);

  if (loading) return <p>Loading…</p>;

  const card = (medicine, showDate) => (
    <MedicineCard key={medicine._id} medicine={medicine} now={now} showDate={showDate} onTaken={markTaken} onDelete={remove} />
  );

  return (
    <>
      <div className="page-head">
        <h1>Today&apos;s medicines</h1>
        <Link className="button" to="/medicines/new">+ Add Medicine</Link>
      </div>

      {error && <p className="alert error" role="alert">{error}</p>}

      {due.length > 0 && (
        <div className="alert reminder" role="alert">
          <strong>⏰ Time to take your medicine</strong>
          <ul>
            {due.map((m) => (
              <li key={m._id}>{m.name} ({m.dosage}) at {formatTime(m.time)}</li>
            ))}
          </ul>
        </div>
      )}

      {todays.length === 0 && !error && <p className="card">No medicines for today.</p>}
      {earlierDue.map((m) => card(m, true))}
      {todays.map((m) => card(m, false))}

      {earlierMissed.length > 0 && (
        <>
          <h2>Missed on earlier days</h2>
          {earlierMissed.map((m) => card(m, true))}
        </>
      )}
    </>
  );
}
