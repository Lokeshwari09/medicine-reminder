// Label + input + validation message. Extra props go to the input.
export default function FormField({ label, name, error, as: Input = 'input', ...props }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <Input id={name} name={name} aria-invalid={Boolean(error)} {...props} />
      {error && <small className="field-error">{error}</small>}
    </div>
  );
}
