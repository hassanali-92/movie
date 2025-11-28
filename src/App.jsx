import React from "react";
import Navbar from "./component/Navbar";
import Card from "./component/Card";
import Footer from "./component/Footer";
import Hero from "./component/Hero";
import { Route, Routes, useLocation } from "react-router-dom";
import NotFound from "./component/NotFound";
import BookPage from "./component/BookPage";
import Ticket from "./component/Ticket";
import CheckoutPage from "./component/Cheackout";

export default function MovieTickets() {
  const routes = ["/", "/card","/book","/ticket","/cheack"];
  const location = useLocation();

  return (
    <div className="bg-black text-gray-300 font-[Poppins] min-h-screen">
  
      {/* Navbar sirf / & /card par render hoga */}
      {routes.includes(location.pathname) && <Navbar />}

      <Routes>

        {/* HOME PAGE → Sirf 3 Movies */}
        <Route
          path="/"
          element={
            <> 
            <Hero />
            <h2 className="text-center text-white text-4xl font-bold mb-10 tracking-wide">
        🔥 In Cinemas Now</h2>
        <Card limit={4} /></>}/>
<Route path="/card" element={<Card />} />
        <Route path="/book/:id" element={<BookPage/>} />
        <Route path="/ticket" element={<Ticket/>} />
        <Route path="/cheack" element={<CheckoutPage/>} />
<Route path="*" element={<NotFound />} />
</Routes>
      

      <Footer />
    </div>
  );
}
