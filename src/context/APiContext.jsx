import  { createContext, useEffect, useState } from "react";

export const Api = createContext();

const APiContext = ({ children }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_KEY = "3839fa69cc184f0ad8a4d3a9f9ef46a8";
  const API_URL = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=1`;
  const IMG_PATH = "https://image.tmdb.org/t/p/w500";

  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => {
        setMovies(data.results); // FIXED
        setLoading(false);
        // console.log(data);
        
      })
      .catch(() => setLoading(true));
  }, []);

  return (
    <ApiContext.Provider value={{ movies, loading, IMG_PATH }}>
      {children}
    </ApiContext.Provider>
  );
};

export default APiContext;
