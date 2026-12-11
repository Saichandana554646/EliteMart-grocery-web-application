import { useEffect, useState } from "react";
import { useLocation2 } from "../context/LocationContext";
import { cities } from "../data/categories";
import { isServiceable, ETA_MINUTES } from "../utils/delivery";

const empty = { label: "Home", city: "Hyderabad", area: "", pin: "", address: "" };

export default function LocationModal() {
  const { modalOpen, closeModal, saved, setCurrent, saveAddress, removeAddress, current } = useLocation2();
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [geoMsg, setGeoMsg] = useState("");

  // Close with the Escape key (accessibility).
  useEffect(() => {
    if (!modalOpen) return;
    const onKey = (e) => e.key === "Escape" && closeModal();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [modalOpen, closeModal]);

  if (!modalOpen) return null;

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const detect = () => {
    if (!navigator.geolocation) return setGeoMsg("Your browser does not support location detection. Please enter your address below.");
    setGeoMsg("Waiting for permission…");
    navigator.geolocation.getCurrentPosition(
      (pos) => setGeoMsg(`Location detected (${pos.coords.latitude.toFixed(3)}, ${pos.coords.longitude.toFixed(3)}). Please type your area and PIN code below to confirm your delivery address.`),
      () => setGeoMsg("Location permission was denied or unavailable. You can enter your address manually below."),
      { timeout: 10000 }
    );
  };

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.area.trim()) err.area = "Enter your area or locality.";
    if (!/^\d{6}$/.test(form.pin)) err.pin = "PIN code must be exactly 6 digits.";
    if (form.address.trim().length < 5) err.address = "Enter your house / street details (min 5 characters).";
    setErrors(err);
    if (Object.keys(err).length) return;
    saveAddress({ ...form, area: form.area.trim(), address: form.address.trim() });
    setForm(empty);
    closeModal();
  };

  return (
    <div className="modal-backdrop-em" onClick={closeModal}>
      <div className="modal-em" role="dialog" aria-modal="true" aria-labelledby="loc-title" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 id="loc-title">Choose delivery location</h2>
          <button className="icon-btn" onClick={closeModal} aria-label="Close">✕</button>
        </div>

        <button className="btn-elite" onClick={detect}>Detect my location</button>
        {geoMsg && <p className="note" role="status">{geoMsg}</p>}

        <h3>Saved addresses</h3>
        {saved.length === 0 && <p className="note">No saved addresses yet. Add one below.</p>}
        <ul className="addr-list">
          {saved.map((a) => (
            <li key={a.id} className={a.id === current?.id ? "selected" : ""}>
              <button className="addr-pick" onClick={() => { setCurrent(a); closeModal(); }}>
                <strong>{a.label}</strong>
                <span>{a.address}, {a.area}, {a.city} {a.pin}</span>
                <em className={isServiceable(a.city, a.pin) ? "ok" : "no"}>
                  {isServiceable(a.city, a.pin) ? `Delivery available · ~${ETA_MINUTES} min (simulated)` : "Not serviceable in this demo"}
                </em>
              </button>
              <button className="icon-btn" aria-label={`Delete ${a.label}`} onClick={() => removeAddress(a.id)}>🗑</button>
            </li>
          ))}
        </ul>

        <h3>Add a new address</h3>
        <form onSubmit={submit} noValidate className="addr-form">
          <label>Label<select name="label" value={form.label} onChange={change}><option>Home</option><option>Work</option><option>Other</option></select></label>
          <label>City<select name="city" value={form.city} onChange={change}>{cities.map((c) => <option key={c}>{c}</option>)}</select></label>
          <label>Area<input name="area" value={form.area} onChange={change} placeholder="e.g. Gachibowli" />{errors.area && <small className="err">{errors.area}</small>}</label>
          <label>PIN code<input name="pin" value={form.pin} onChange={change} inputMode="numeric" maxLength={6} placeholder="500032" />{errors.pin && <small className="err">{errors.pin}</small>}</label>
          <label className="wide">Address<input name="address" value={form.address} onChange={change} placeholder="House no, street, landmark" />{errors.address && <small className="err">{errors.address}</small>}</label>
          <button className="btn-elite wide" type="submit">Save and deliver here</button>
        </form>
      </div>
    </div>
  );
}
