import { useState, useEffect } from "react";

const BASE_URL = "https://api.themoviedb.org/3";
const API_KEY = process.env.REACT_APP_API_KEY;

export function useSearch(query, setError) {
  const [searchResults, setSearchResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const searchMovies = async () => {
      if (!query) return;
      setIsLoading(true);
      setError("");
      try {
        const res = await fetch(
          `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${query}`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error("Network response was not ok");

        const data = await res.json();
        setSearchResults(data.results);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        setIsLoading(false);
      }
    };
    searchMovies();
    return () => controller.abort();
  }, [query, setError]);

  return { searchResults, isLoading };
}
