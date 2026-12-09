import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function ShowPage({ watchlist, onToggleWatchlist }) {
  const { id } = useParams();

  const [show, setShow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchShow() {
      try {
        setLoading(true);
        setError("");
        setShow(null);

        const response = await fetch(`https://api.tvmaze.com/shows/${id}`);

        if (!response.ok) {
          throw new Error("Show not found");
        }

        const data = await response.json();

        setShow(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchShow();
  }, [id]);

  if (loading) {
    return <p className="loading-message">Loading...</p>;
  }

  if (error) {
    return (
      <div className="error-message">
        <p>{error}</p>
        <Link to="/">Back to Home</Link>
      </div>
    );
  }

  const image =
    show.image?.original || show.image?.medium || "/placeholder.png";

  const genres = show.genres?.join(" • ") || "Unknown";

  const rating = show.rating?.average ?? "Not Rated";

  const summary = show.summary
    ? show.summary.replace(/<[^>]*>/g, "").trim()
    : "No description available.";

  const isInWatchlist = watchlist.includes(show.id);

  return (
    <section className="show-details-page">
      <Link to="/" className="back-home">
        ← Back to Home
      </Link>

      <div className="show-details-container">
        <div className="show-details-image">
          <img src={image} alt={show.name} />
        </div>

        <div className="show-details-info">
          <h1>{show.name}</h1>

          <p>Genre: {genres}</p>
          <p>⭐ Rating: {rating}</p>
          <p>Premiered: {show.premiered || "Unknown"}</p>
          <p>Status: {show.status || "Unknown"}</p>

          <h3>About This Show</h3>

          <p className="show-summary">{summary}</p>

          <button
            className="watchlist-button"
            onClick={() => onToggleWatchlist(show.id)}
          >
            {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default ShowPage;
