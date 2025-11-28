import React, { useContext, useState } from "react";
import { Api } from "../context/APiContext";
import { TicketContext } from "../context/AddTicket";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const BookPage = () => {
  const { movies, loading, IMG_PATH } = useContext(Api);
  const { addBooking } = useContext(TicketContext);

  const { id } = useParams();
  const navigate = useNavigate();

  const [count, setCount] = useState(1);
  const ticketPrice = 1447;

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-black">
        <div className="w-12 h-12 border-4 border-yellow-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  const movie = movies.find((m) => m.id === parseInt(id));

  if (!movie) {
    return (
      <h1 className="text-center text-white text-2xl mt-20">
        ❌ Movie Not Found!
      </h1>
    );
  }

  const handleBooking = () => {
    const totalPrice = ticketPrice * count;

    // Save booking to context
    addBooking(movie, count, totalPrice);

    // Show toast and redirect after toast ends
    toast.success(
      `🎉 Booking Confirmed!\nMovie: ${movie.title}\nTickets: ${count}\nTotal: PKR ${totalPrice}`,
      {
        position: "top-right",
        autoClose: 1000,
        onClose: () => navigate("/ticket"), // Redirect to home
      }
    );
  };

  return (
    <div className="min-h-screen p-6 bg-gradient-to-r from-gray-900 via-black to-gray-900 flex justify-center items-start">
      <div className="max-w-6xl w-full bg-[#111] shadow-2xl rounded-xl p-6 md:flex gap-8 border border-white/10">
        {/* Poster */}
        <img
          src={IMG_PATH + movie.poster_path}
          alt={movie.title}
          className="w-full md:w-1/2 rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
        />

        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-yellow-400 mb-4">
              {movie.title}
            </h1>

            <div className="mt-4 text-lg mb-4">
              <p>
                <span className="font-semibold text-gray-300">📅 Release Date:</span>{" "}
                {movie.release_date}
              </p>
              <p className="mt-2">
                <span className="font-semibold text-gray-300">⭐ Rating:</span>{" "}
                {movie.vote_average}
              </p>
            </div>

            <p className="text-white leading-relaxed mb-6 mt-4 text-xl">
              <span className="text-yellow-400 font-bold">Overview:</span>
              <br />
              {movie.overview || "No description available."}
            </p>
          </div>

          <div>
            {/* Ticket selector */}
            <div className="flex items-center gap-4 mb-4">
              <button
                onClick={() => setCount(count > 1 ? count - 1 : 1)}
                className="w-12 h-12 bg-red-600 text-xl font-bold hover:bg-red-700 transition rounded-lg"
              >
                -
              </button>
              <span className="text-2xl font-semibold">{count}</span>
              <button
                onClick={() => setCount(count + 1)}
                className="w-12 h-12 bg-red-600 text-xl font-bold hover:bg-red-700 transition rounded-lg"
              >
                +
              </button>
            </div>

            {/* Total Price */}
            <p className="text-2xl font-semibold mb-6">
              💰 Total:{" "}
              <span className="text-yellow-400">
                PKR {ticketPrice * count}
              </span>
            </p>

            {/* Confirm Button */}
            <button
              onClick={handleBooking}
              className="block w-full text-center mt-6 py-3 bg-red-600 rounded-lg font-semibold hover:bg-red-700 transition"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookPage;
