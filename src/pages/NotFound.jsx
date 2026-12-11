import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="not-found">
      <h1>This aisle doesn't exist</h1>
      <p>The page you opened has moved or never existed.</p>
      <Link className="btn-elite" to="/">Back to home</Link>
    </div>
  );
}
