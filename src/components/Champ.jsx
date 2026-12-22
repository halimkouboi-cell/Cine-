export default function Champ({ label, largeur = "col-12", ...props }) {
  return (
    <div className={largeur}>
      <label className="form-label" htmlFor={props.name}>{label} *</label>
      <input id={props.name} className="form-control" required {...props} />
    </div>
  );
}
