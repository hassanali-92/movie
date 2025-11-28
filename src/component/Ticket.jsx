import React, { useContext } from "react";
import { TicketContext } from "../context/AddTicket";
import { Link } from "react-router-dom";

const TicketCart = () => {
  const { cartItems, updateCartQty, removeCartItem, getTotalPrice } = useContext(TicketContext);

  const handleIncrease = (item) => {
    updateCartQty(item, 1);
  };

  const handleDecrease = (item) => {
    if (item.cartQty > 1) {
      updateCartQty(item, -1);
    } else {
      removeCartItem(item); // Delete if quantity 1
    }
  };

  return (
    <div className="pt-24 max-w-6xl mx-auto px-4">
      <h2 className="text-2xl font-bold mb-6 text-yellow-400">🎟 Your Tickets</h2>

      {cartItems.length === 0 ? (
        <p className="text-gray-500 text-center mt-20">No tickets booked yet</p>
      ) : (
        <div className="flex flex-col gap-4">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 border rounded-lg p-4 shadow-sm bg-gray-900 text-white"
            >
              {/* Movie Poster */}
              <Link to={`/book/${item.id}`}>
                <img
                  src={item.poster_path ? "https://image.tmdb.org/t/p/w500" + item.poster_path : "https://via.placeholder.com/80"}
                  alt={item.title}
                  className="w-20 h-28 object-cover rounded-md"
                />
              </Link>

              {/* Movie Info */}
              <div className="flex-1 flex flex-col">
                <h5 className="font-semibold text-lg">{item.title}</h5>
                <span className="text-gray-400 text-sm">⭐ Rating: {item.vote_average || "N/A"}</span>
                <span className="text-gray-400 text-sm">
                  Overview: {item.overview ? item.overview.slice(0, 60) + "..." : "No description"}
                </span>
              </div>

              {/* Quantity Controls */}
              <div className="flex flex-col items-center gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleDecrease(item)}
                    className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600"
                  >
                    -
                  </button>
                  <span>{item.cartQty}</span>
                  <button
                    onClick={() => handleIncrease(item)}
                    className="px-2 py-1 bg-gray-700 rounded hover:bg-gray-600"
                  >
                    +
                  </button>
                </div>
                <div className="mt-2 font-semibold">
                  Total: PKR {item.price ? item.price * item.cartQty : 1447 * item.cartQty}
                </div>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => removeCartItem(item)}
                className="ml-4 text-red-600 font-bold text-xl"
              >
                X
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Cart Total & Checkout */}
      {cartItems.length > 0 && (
        <div className="mt-6 flex justify-between items-center bg-gray-800 p-4 rounded-lg text-white">
          <span className="font-bold text-lg">
            Total: PKR {getTotalPrice() || cartItems.reduce((acc, i) => acc + 1447 * i.cartQty, 0)}
          </span>
          <Link to="/cheack">
            <button className="bg-yellow-500 text-black px-4 py-2 rounded-lg hover:bg-yellow-600">
              Checkout
            </button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default TicketCart;
