import { Link } from "react-router-dom";

// Honest "coming in a later phase" page for routes whose feature is built in that phase.
export default function PhasePage({ title, phase, children }) {
  return (
    <div className="phase-page">
      <h1>{title}</h1>
      {children}
      <p>This page is built in <strong>Phase {phase}</strong> of the Elite Mart plan. Navigation to it already works.</p>
      <Link className="btn-elite" to="/categories">Browse categories</Link>
    </div>
  );
}
