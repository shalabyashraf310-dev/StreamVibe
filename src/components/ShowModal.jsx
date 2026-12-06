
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

        <img src={show.poster} alt={show.title} />

        <div className="modal-info">
          <h2>{show.title}</h2>

          <p>Genre: {show.genre}</p>
          <p>Year: {show.year}</p>
          <p>⭐ {show.rating}</p>

          <p className="modal-description">
            {show.description}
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
