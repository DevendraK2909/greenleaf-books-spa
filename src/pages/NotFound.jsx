import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container" style={{ textAlign: "center", padding: "3.5rem 1rem" }}>
      <h1 className="section-title" style={{ fontSize: "2.25rem" }}>
        404 – Page Not Found
      </h1>
      <p className="section-subtitle">The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">
        Go Back Home
      </Link>
    </div>
  );
}