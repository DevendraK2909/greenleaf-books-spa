 export default function About() {
  return (
    <div className="container" style={{ maxWidth: "780px" }}>
      <h1 className="section-title">About GreenLeaf Books</h1>
      <p className="section-subtitle">An independent neighborhood bookshop founded in 2018.</p>

      <div className="grid">
        <div className="card">
          <h3>Our Story</h3>
          <p>
            GreenLeaf Books started with a simple goal: to create a calm, welcoming space where readers can discover
            thoughtful books, enjoy a cup of tea, and join weekly weekend reading clubs.
          </p>
        </div>

        <div className="card">
          <h3>Store Location & Hours</h3>
          <p>
            42 Park Avenue, Ground Floor
            <br />
            Monday – Sunday: 9:00 AM to 8:00 PM
            <br />
            Weekend Book Club: Saturdays at 5:00 PM
          </p>
        </div>
      </div>
    </div>
  );
}