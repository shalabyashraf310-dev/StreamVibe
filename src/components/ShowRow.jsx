
import ShowCard from "./ShowCard";

function ShowRow({ title, shows, onSelect }) {
  return (
    <section className="show-section">
      <h2>{title}</h2>

      <div className="shows-container">
        {shows.map((show) => (
          <ShowCard
            key={show.id}
            show={show}
            title={show.title}
            genre={show.genre}
            year={show.year}
            rating={show.rating}
            poster={show.poster}
            onSelect={onSelect}
          />
        ))}
      </div>
    </section>
  );
}

export default ShowRow;
