import React from 'react'
import { Link } from 'react-router-dom'

const Hero = () => {
  return (
    <div>
      <section
        className="h-[70vh] bg-cover bg-center flex flex-col justify-center items-center text-center px-4"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.8)), url('https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?auto=format&fit=crop&w=1400&q=80')",
        }}
      >
        <h1 className="text-4xl md:text-5xl font-bold text-yellow-400 drop-shadow-lg">
          Book Your Movie Tickets Online
        </h1>
        <p className="text-gray-200 max-w-2xl mt-4 text-lg">
          Browse the latest and upcoming movies & grab your seats today!
        </p>
        <Link to="/card">
        <button className="mt-5 bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-lg text-white font-semibold shadow-lg">
          Explore Movies
        </button>
        </Link>
      </section>
    </div>
  )
}

export default Hero
