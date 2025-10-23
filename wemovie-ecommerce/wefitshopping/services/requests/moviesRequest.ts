import api from "../api";

interface Movie {
    id: number;
    title: string;
    price: number;
    image: string;
}

export async function getMovies(): Promise<Movie[] | undefined> {
    const {data} = await api.get("/movies");

    return data.products;
}