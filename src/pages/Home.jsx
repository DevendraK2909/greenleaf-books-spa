import { Link } from "react-router-dom";
import { books } from "../data/booksData";

export default function Home() {
  return (
    <div className="container">
      <section className="hero">
        <h1>Welcome to GreenLeaf Books</h1>
        <p>
          Your neighborhood independent bookstore and quiet reading corner. Browse curated fiction, cookbooks, and
          non-fiction titles online before your next visit.
        </p>
        <div className="btn-group">
          <Link to="/books" className="btn btn-primary">
            Browse Catalog
          </Link>
          <Link to="/about" className="btn btn-outline">
            Visit Our Store
          </Link>
        </div>
      </section>

      <section>
        <h2 className="section-title">Staff Picks This Month</h2>
        <p className="section-subtitle">Click any title to read a full summary.</p>
        <div className="grid">
          {books.slice(0, 3).map((book) => (
            <article key={book.id} className="card">
              <div>
                <div className="meta">{book.genre}</div>
                <h3>{book.title}</h3>
                <p>By {book.author}</p>
                <p>{book.summary}</p>
              </div>
              <Link to={`/books/${book.id}`} className="btn btn-outline">
                View Book ({book.price})
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}