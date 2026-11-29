import { Link } from "react-router-dom";
import { books } from "../data/booksData";

export default function Books() {
  return (
    <div className="container">
      <h1 className="section-title">Book Catalog</h1>
      <p className="section-subtitle">Explore all currently available titles in our store.</p>

      <div className="grid">
        {books.map((book) => (
          <article key={book.id} className="card">
            <div>
              <div className="meta">
                {book.genre} • {book.price}
              </div>
              <h3>{book.title}</h3>
              <p style={{ fontWeight: 500, color: "var(--text)", marginBottom: "0.5rem" }}>By {book.author}</p>
              <p>{book.summary}</p>
            </div>
            <Link to={`/books/${book.id}`} className="btn btn-primary">
              Read Details
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}