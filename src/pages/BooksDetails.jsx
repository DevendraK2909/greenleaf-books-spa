import { useParams, Link } from "react-router-dom";
import { books } from "../data/booksData";

export default function BookDetail() {
  const { id } = useParams();
  const book = books.find((item) => item.id === id);

  if (!book) {
    return (
      <div className="container">
        <h2>Book Not Found</h2>
        <p className="section-subtitle">Sorry, we could not find that title in our catalog.</p>
        <Link to="/books" className="btn btn-primary">
          ← Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: "720px" }}>
      <Link to="/books" className="btn btn-outline" style={{ marginBottom: "1.25rem" }}>
        ← Back to Catalog
      </Link>

      <div className="card">
        <div>
          <div className="meta">{book.genre}</div>
          <h1 className="section-title">{book.title}</h1>
          <p style={{ fontWeight: 600, color: "var(--text)", marginBottom: "1rem" }}>
            Author: {book.author} • Price: {book.price}
          </p>
          <p>{book.description}</p>
          <Link to="/contact" className="btn btn-primary">
            Reserve a Copy
          </Link>
        </div>
      </div>
    </div>
  );
}