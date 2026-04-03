import React from "react";
import { useMovieStore } from "../store/useMovieStore";

const MovieCard = ({ movie }) => {
  const { addFavorite, removeFavorite, isFavorite } = useMovieStore();

  const favorite = isFavorite(movie.id);

  const handleFavorite = () => {
    if (favorite) {
      removeFavorite(movie.id);
    } else {
      addFavorite(movie);
    }
  };

  const { title, vote_average, poster_path, release_date, original_language } =
    movie;

  return (
    <div className="movie-card relative">
      <img
        src={
          poster_path
            ? `https://image.tmdb.org/t/p/w500/${poster_path}`
            : "/no-movie.png"
        }
        alt={title}
      />

      {/* ⭐ Favorite Button */}
      <button
        onClick={handleFavorite}
        className={`absolute top-2 right-2 text-xl p-2 rounded-full transition ${
          favorite ? "bg-yellow-400 text-black" : "bg-black/60 text-white"
        }`}
      >
        {favorite ? "★" : "☆"}
      </button>

      <div className="mt-4">
        <h3>{title}</h3>

        <div className="content">
          <div className="rating">
            <img src="star.svg" alt="Star Icon" />
            <p>{vote_average ? vote_average.toFixed(1) : "N/A"}</p>
          </div>

          <span>•</span>
          <p className="lang">{original_language}</p>

          <span>•</span>
          <p className="year">
            {release_date ? release_date.split("-")[0] : "N/A"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
