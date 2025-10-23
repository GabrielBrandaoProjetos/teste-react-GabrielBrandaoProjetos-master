import { getMovies } from "@/services/requests/moviesRequest";
import { useQuery } from "@tanstack/react-query";


export function useGetMovies() {
     const response = useQuery({
    queryKey: ["movies"],
    queryFn: getMovies,
  });

  return response 
}