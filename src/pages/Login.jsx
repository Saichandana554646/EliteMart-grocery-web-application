import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import Logo from "../components/Logo";

// Two separate sign-in pages: /login (customers) and /admin-login (store admin, not linked from the shop).
// Each page only accepts its own kind of account, and shows only its own demo hint.
export default function Login({ admin = false }) {
  const { user, login, register } = useAuth();
  const toast = useToast(); const nav = useNavigate(); const loc = useLocation();
  const [formMode, setMode] = useState("login");
  const mode = admin ? "login" : formMode; // admins cannot self-register
  const [f, setF] = useState({ name: "", email: "", phone: "", password: "" });
  const [err, setErr] = useState({}); const [formErr, setFormErr] = useState("");
  const set = (k) => (e) => setF((s) => ({ ...s, [k]: e.target.value }));
  const from = loc.state?.from?.pathname;
  const home = (u) => (u.role === "admin" ? "/admin" : from || "/");
  const portal = admin ? "admin" : "customer";

  if (user) return <Navigate to={admin ? (user.role === "admin" ? "/admin" : "/") : home(user)} replace />;

  const submit = (e) => {
    e.preventDefault();
    const x = {};
    if (mode === "register") {
      if (f.name.trim().length < 2) x.name = "Enter your name";
      if (!/^[6-9]\d{9}$/.test(f.phone)) x.phone = "Enter a 10-digit mobile number";
      if (f.password.length < 6) x.password = "Use at least 6 characters";
    }
    if (!/^\S+@\S+\.\S+$/.test(f.email)) x.email = "Enter a valid email";
    if (!f.password) x.password = x.password || "Enter your password";
    setErr(x); setFormErr("");
    if (Object.keys(x).length) return;
    const r = mode === "login" ? login(f.email, f.password, portal) : register(f);
    if (!r.ok) return setFormErr(r.msg);
    toast(mode === "login" ? `Welcome back, ${r.user.name}!` : "Account created. 50 welcome points added!");
    nav(home(r.user), { replace: true });
  };
  const fill = (email, password) => { setMode("login"); setF((s) => ({ ...s, email, password })); setErr({}); setFormErr(""); };
  const inp = (k, label, props = {}) => (
    <label className={`fld ${err[k] ? "bad" : ""}`}>{label}
      <input value={f[k]} onChange={set(k)} aria-invalid={Boolean(err[k])} {...props} />
      {err[k] && <small className="err-txt">{err[k]}</small>}
    </label>
  );

  return (
    <div className="auth-wrap">
      <form className="auth-card" onSubmit={submit} noValidate>
        <Logo />
        {admin && <h2 className="auth-title"><i className="bi bi-shield-lock" /> Admin sign in</h2>}
        {!admin && <div className="seg" role="tablist">
          <button type="button" role="tab" aria-selected={mode === "login"} className={mode === "login" ? "on" : ""} onClick={() => { setMode("login"); setErr({}); setFormErr(""); }}>Login</button>
          <button type="button" role="tab" aria-selected={mode === "register"} className={mode === "register" ? "on" : ""} onClick={() => { setMode("register"); setErr({}); setFormErr(""); }}>Create account</button>
        </div>}
        {loc.state?.from && <p className="note-bar">Please log in to continue.</p>}
        {mode === "register" && inp("name", "Full name", { autoComplete: "name" })}
        {inp("email", "Email", { type: "email", autoComplete: "email" })}
        {mode === "register" && inp("phone", "Mobile number", { inputMode: "numeric", maxLength: 10 })}
        {inp("password", "Password", { type: "password", autoComplete: mode === "login" ? "current-password" : "new-password" })}
        {formErr && <p className="err-txt" role="alert">{formErr}</p>}
        <button className="btn-brand wide" type="submit">{mode === "login" ? "Login" : "Create account"}</button>
        <div className="demo-box">
          <b>{admin ? "Demo admin" : "Demo customer"}</b> <small className="muted">(click to fill)</small>
          {admin
            ? <button type="button" className="link-btn" onClick={() => fill("admin@elitemart.com", "Admin@123")}>admin@elitemart.com / Admin@123</button>
            : <button type="button" className="link-btn" onClick={() => fill("demo@elitemart.com", "Demo@123")}>demo@elitemart.com / Demo@123</button>}
        </div>
        {admin && <Link to="/" className="muted" style={{ textAlign: "center", fontSize: ".85rem" }}>← Back to store</Link>}
      </form>
    </div>
  );
}
