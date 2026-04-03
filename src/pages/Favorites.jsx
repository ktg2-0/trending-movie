import React from "react";
import { useMovieStore } from "../store/useMovieStore";
import MovieCard from "../component/MovieCard";

const Favorites = () => {
  const { favorites } = useMovieStore();

  return (
    <main className="min-h-screen p-6 text-white bg-black">
      <h1 className="text-3xl font-bold mb-6">⭐ Favorites</h1>

      {favorites.length === 0 ? (
        <p>No favorite movies yet.</p>
      ) : (
        <ul className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {favorites.map((movie) => (
            <li key={movie.id}>
              <MovieCard movie={movie} />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
};

export default Favorites;
