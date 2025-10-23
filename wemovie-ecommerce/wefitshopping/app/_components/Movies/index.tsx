"use client";
import { Movie } from "@/types/movieTypes";
import { MovieCard } from "./MovieCard";

interface MoviesProps {
  movies: Movie[];
}

export function Movies({ movies }: MoviesProps) {
  return (
    <div className="w-full max-w-[1080] h-auto grid items-center lg:grid-cols-3 sm:grid-cols-2 gap-6 pb-10">
      {movies.map((movie: Movie) => (
        <MovieCard key={movie.id} {...movie} />
      ))}
      <div className="min-h-10" />
    </div>
  );
}
