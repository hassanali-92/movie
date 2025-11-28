import React, { useContext, useState } from "react";
import { TicketContext } from "../context/AddTicket";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const CheckoutPage = () => {
  const { cartItems } = useContext(TicketContext);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const totalPrice = cartItems.reduce(
      (acc, i) => (i.price || 1447) * i.cartQty + acc,
      0
    );

    // Show toast and redirect after it closes
    toast.success(
      `🎉 Order placed successfully!\nName: ${formData.name}\nTotal: PKR ${totalPrice}`,
      {
        onClose: () => navigate("/"), // redirect after toast ends
        autoClose: 1000, // 1 seconds
      }
    );

    // Optional: reset form
    setFormData({ name: "", email: "", phone: "", address: "" });
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-900 text-white">
        <h2 className="text-2xl">No tickets booked yet!</h2>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white pt-24 px-4 max-w-6xl mx-auto pb-40">
      <h1 className="text-3xl font-bold text-yellow-400 mb-6">🛒 Checkout</h1>

      {/* Cart Items */}
      <div className="flex flex-col gap-6 mb-8">
        {cartItems.map((item) => {
          const ticketPrice = item.price || 1447;
          return (
            <div
              key={item.id}
              className="flex flex-col md:flex-row items-center md:items-start gap-4 border rounded-lg p-4 bg-gray-800"
            >
              <img
                src={
                  item.poster_path
                    ? "https://image.tmdb.org/t/p/w500" + item.poster_path
                    : "https://via.placeholder.com/100"
                }
                alt={item.title}
                className="w-24 h-36 object-cover rounded-lg"
              />
              <div className="flex-1 flex flex-col md:ml-4">
                <h2 className="text-xl font-bold text-yellow-400">{item.title}</h2>
                <p className="text-gray-300">⭐ Rating: {item.vote_average || "N/A"}</p>
                <p className="text-gray-300 mt-2">
                  Tickets: <span className="font-semibold">{item.cartQty}</span>
                </p>
                <p className="text-gray-300 mt-1">
                  Total: <span className="font-bold">PKR {ticketPrice * item.cartQty}</span>
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Grand Total */}
      <div className="mt-2 flex justify-end items-center text-xl font-bold text-yellow-400 mb-8">
        Grand Total: PKR {cartItems.reduce((acc, i) => (i.price || 1447) * i.cartQty + acc, 0)}
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-6 rounded-lg flex flex-col gap-4"
      >
        <h2 className="text-2xl font-bold text-yellow-400 mb-4">Your Details</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          required
          value={formData.name}
          onChange={handleChange}
          className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          required
          value={formData.email}
          onChange={handleChange}
          className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400"
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          required
          value={formData.phone}
          onChange={handleChange}
          className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400"
        />

        <textarea
          name="address"
          placeholder="Address"
          required
          value={formData.address}
          onChange={handleChange}
          className="p-3 rounded-lg bg-gray-700 text-white placeholder-gray-400"
        />

        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-3 rounded-lg font-semibold mt-4"
        >
          Place Order
        </button>
      </form>
    </div>
  );
};

export default CheckoutPage;
