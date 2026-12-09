
import { useEffect } from "react";

function ShowModal({
  show,
  onClose,
  isInWatchlist,
  onToggleWatchlist,
}) {
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const image =
    show.image?.original ||
    show.image?.medium ||
    "/placeholder.png";

  const genres = show.genres?.join(", ") || "Unknown";

  const year = show.premiered
    ? show.premiered.slice(0, 4)
    : "Unknown";

  const rating = show.rating?.average ?? "Not Rated";

  const summary = show.summary
    ? show.summary.replace(/<[^>]+>/g, "")
    : "No description available.";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="show-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          ×
        </button>

        <img src={image} alt={show.name} />

        <div className="modal-info">
          <h2>{show.name}</h2>

          <p>Genre: {genres}</p>

          <p>Year: {year}</p>

          <p>⭐ {rating}</p>

          <p className="modal-description">
            {summary}
          </p>

          <button
            className="watchlist-button"
            onClick={onToggleWatchlist}
          >
            {isInWatchlist
              ? "Remove from Watchlist"
              : "Add to Watchlist"}
          </button>

          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default ShowModal;
