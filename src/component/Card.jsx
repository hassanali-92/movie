import { useContext } from "react";
import { Api } from "../context/APiContext";
import { Link } from "react-router-dom";

const Card = ({ limit }) => {
  const { movies, loading, IMG_PATH } = useContext(Api);
  if (loading){
  
    return <div className="min-h-screen flex justify-center items-center">
        <div className="w-14 h-14 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin shadow-lg"></div>
      </div>
  } 
    

  // Agar limit diya ho → utni movies show kro
  const displayMovies = limit ? movies.slice(0, limit) : movies;

  return (
    <section className="container mx-auto px-4 py-10">
     

      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {displayMovies.map((movie) => (
          <div
            key={movie.id}
            className="bg-[#111] rounded-xl overflow-hidden shadow-xl border border-white/10 hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer group"
          >
            <div className="relative">
              <Link to={`/book/${movie.id}`}>
              <img
                src={IMG_PATH + movie.poster_path}
                alt={movie.title}
                className="w-full h-[350px] object-cover group-hover:opacity-90 transition"
              />
         </Link>
              <span className="absolute top-3 right-3 bg-black/70 text-white px-2 py-1 rounded-md text-sm">
                ⭐ {movie.vote_average.toFixed(1)}
              </span>
            </div>

            <div className="p-5">
              <h5 className="text-white text-lg font-semibold line-clamp-1">
                {movie.title}
              </h5>

              <p className="text-gray-400 text-sm mt-1">
                📅 {movie.release_date}
              </p>

              <p className="text-gray-300 mt-2 font-medium">
                {movie.adult ? (
                  <span className="text-red-500 font-bold">18+ • Adult</span>
                ) : (
                  <span className="text-green-400 font-bold">PG • Family</span>
                )}
              </p>
<Link to={`/book/${movie.id}`}>
              <button className="mt-4 w-full bg-red-600 hover:bg-red-800 text-white py-2 rounded-lg font-medium transition">
                Book Now
              </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Card;
