import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white px-6">
      <h1 className="text-7xl font-bold text-red-500 mb-4">404</h1>
      <h2 className="text-3xl font-semibold mb-2">Page Not Found</h2>

      <p className="text-gray-400 text-center max-w-md mb-6">
        Oops! The page you're looking for doesn't exist or has been moved.
      </p>

      <Link
        to="/"
        className="px-6 py-3 bg-red-600 rounded-lg hover:bg-red-500 transition text-white font-semibold"
      >
        Go Back Home
      </Link>
    </div>
  );
}
