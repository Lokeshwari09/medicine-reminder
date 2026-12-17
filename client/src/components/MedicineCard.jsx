import { Link } from 'react-router-dom';
import { formatDate, formatTime, getReminderLabel } from '../utils/reminder.js';

export default function MedicineCard({ medicine, now, showDate, onTaken, onDelete }) {
  const label = getReminderLabel(medicine, now);
  const style = label.toLowerCase().replace(' ', '-');

  return (
    <article className={`card medicine ${style}`}>
      <div className="when">
        <strong>{formatTime(medicine.time)}</strong>
        {showDate && <span>{formatDate(medicine.date)}</span>}
      </div>

      <div className="details">
        <h3>{medicine.name} <span className={`badge ${style}`}>{label}</span></h3>
        <p>{medicine.dosage}{medicine.notes && ` · ${medicine.notes}`}</p>
      </div>

      <div className="actions">
        {medicine.status !== 'Taken' && (
          <button type="button" className="button" onClick={() => onTaken(medicine._id)}>Mark as Taken</button>
        )}
        <Link className="button secondary" to={`/medicines/${medicine._id}/edit`}>Edit</Link>
        <button type="button" className="button danger" onClick={() => onDelete(medicine)}>Delete</button>
      </div>
    </article>
  );
}
