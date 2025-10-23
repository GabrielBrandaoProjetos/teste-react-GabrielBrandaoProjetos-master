"use client";
import { EmptyMovies } from "@/app/_components/EmptyMovies";
import { useGetMovies } from "@/hooks/movie/useGetMovies";
import { Movies } from "./_components/Movies";
import { LoadingCircle } from "@/components/LoadingCircle";

export default function Home() {
  const { data: movies, isLoading } = useGetMovies();

  const renderContent = () => {
    if (isLoading) return <LoadingCircle />;
    if (!movies?.length) return <EmptyMovies label="Recarregar página" />;
    return <Movies movies={movies} />;
  };

  return (
    <div className="w-full h-[calc(100%-88px)] flex justify-center pb-10 px-4 overflow-auto">
      {renderContent()}
    </div>
  );
}
