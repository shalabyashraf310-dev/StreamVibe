
function ShowCard({ show, onSelect }) {
  return (
    <div
      className="show-card"
      onClick={() => onSelect(show)}
    >
      <img
        src={show.poster}
        alt={show.title}
        loading="lazy"
      />

      <h3>{show.title}</h3>
      <p>{show.genre}</p>
      <p>{show.year}</p>
      <p>⭐ {show.rating}</p>
    </div>
  );
}

export default ShowCard;
