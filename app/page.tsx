
"use client";

import { useState } from "react";

export default function Home() {

  const [showPorsche, setShowPorsche] = useState(false);
  const [showMercedes, setShowMercedes] = useState(false);
const [showLamborghini, setShowLamborghini] = useState(false);
const [brand, setBrand] = useState("All");

  return (
    <div className="bg-black text-white min-h-screen">

      <nav className="flex flex-col md:flex-row gap-4 justify-between items-center p-6 border-b border-gray-800">

        <h1 className="text-2xl font-bold text-[#C5AC7D]">
          KAVALLO MOTORS
        </h1>

        <div className="flex gap-6">
          <a href="/">Home</a>
          <a href="#inventory">Inventory</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

      </nav>

      <section className="bg-[url('/images/hero.jpg')] bg-cover bg-center h-[600px]">

        <div className="bg-black/50 h-full flex flex-col justify-center items-center text-center">

          <h1 className="text-4xl md:text-6xl font-bold">
            Beyond Ordinary.
          </h1>

          <p className="text-xl mt-4">
            Discover our exclusive collection of premium vehicles.
          </p>

          <a href="#inventory" className="bg-[#C5AC7D] text-black px-8 py-3 mt-6">
            Explore Collection
          </a>

        </div>

      </section>

            <section id="inventory" className="p-10">

        <h2 className="text-4xl font-bold text-center">
          Our Collection
        </h2>

        <div className="flex justify-center gap-4 mt-6">

  <button
    onClick={() => setBrand("All")}
    className="border px-6 py-2 cursor-pointer"
  >
    All
  </button>

  <button
    onClick={() => setBrand("Porsche")}
    className="border px-6 py-2 cursor-pointer"
  >
    Porsche
  </button>

  <button
    onClick={() => setBrand("Mercedes")}
    className="border px-6 py-2 cursor-pointer"
  >
    Mercedes
  </button>

  <button
    onClick={() => setBrand("Lamborghini")}
    className="border px-6 py-2 cursor-pointer"
  >
    Lamborghini
  </button>

</div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 items-start">

          <div className={brand === "All" || brand === "Porsche" ? "bg-neutral-900" : "hidden"}>

            <img
              src="/images/porsche.jpg"
              className="w-full h-60 object-cover"
              alt="Porsche 911 GT3 RS"
            />

            <div className="p-5">

              <h3 className="text-2xl font-bold">
                Porsche 911 GT3 RS
              </h3>

              <p className="text-gray-400">
                2024 | 525 HP
              </p>

              <p className="text-[#C5AC7D] text-xl mt-3">
                €249,900
              </p>

              <button
                onClick={() => setShowPorsche(!showPorsche)}
                className="border border-[#C5AC7D] w-full p-3 mt-4 cursor-pointer"
              >
                View Details
              </button>

              <div className={showPorsche ? "block mt-4" : "hidden"}>
                <p>Engine: 4.0L Flat-6</p>
                <p>Transmission: Automatic PDK</p>
                <p>0-100 km/h: 3.2 seconds</p>
                <p>Top Speed: 296 km/h</p>
              </div>

              

            </div>

          </div>


  <div className={brand === "All" || brand === "Mercedes" ? "bg-neutral-900" : "hidden"}>

  <img
    src="/images/mercedes.jpg"
    className="w-full h-60 object-cover"
    alt="Mercedes AMG GT 63"
  />

  <div className="p-5">

    <h3 className="text-2xl font-bold">
      Mercedes AMG GT 63
    </h3>

    <p className="text-gray-400">
      2024 | 585 HP
    </p>

    <p className="text-[#C5AC7D] text-xl mt-3">
      €189,900
    </p>

    <button
      onClick={() => setShowMercedes(!showMercedes)}
      className="border border-[#C5AC7D] w-full p-3 mt-4 cursor-pointer"
    >
      View Details
    </button>

    <div className={showMercedes ? "block mt-4" : "hidden"}>
      <p>Engine: 4.0L V8</p>
      <p>Transmission: Automatic</p>
      <p>0-100 km/h: 3.2 seconds</p>
      <p>Top Speed: 315 km/h</p>
    </div>

  </div>

</div>




<div className={brand === "All" || brand === "Lamborghini" ? "bg-neutral-900" : "hidden"}>

<img
  src="/images/lamborghini.jpg"
  className="w-full h-60 object-cover"
  alt="Lamborghini Huracan EVO"
/>

  <div className="p-5">

    <h3 className="text-2xl font-bold">
      Lamborghini Huracán EVO
    </h3>

    <p className="text-gray-400">
      2023 | 640 HP
    </p>

    <p className="text-[#C5AC7D] text-xl mt-3">
      €279,900
    </p>

            <button
          onClick={() => setShowLamborghini(!showLamborghini)}
          className="border border-[#C5AC7D] w-full p-3 mt-4 cursor-pointer"
        >
          View Details
        </button>

        <div className={showLamborghini ? "block mt-4" : "hidden"}>
          <p>Engine: 5.2L V10</p>
          <p>Transmission: Automatic</p>
          <p>0-100 km/h: 2.9 seconds</p>
          <p>Top Speed: 325+ km/h</p>
        </div>  

  </div>

</div>



        </div>

      </section>


<section id="about" className="bg-neutral-900 p-10">

  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

    <img
      src="/images/showroom.jpg"
      className="w-full h-96 object-cover"
      alt="Kavallo Motors Showroom"
    />

    <div>

      <p className="text-[#C5AC7D]">
        ABOUT KAVALLO MOTORS
      </p>

      <h2 className="text-4xl font-bold mt-4">
        Driven by Excellence.
      </h2>

      <p className="text-gray-400 mt-6">
        At Kavallo Motors, we believe that a car is
        more than just transportation. It is a statement
        of luxury, performance and individuality.
      </p>

      <p className="text-gray-400 mt-4">
        We offer an exclusive collection of exceptional
        vehicles for those who demand more.
      </p>

    </div>

  </div>

  <div className="grid grid-cols-3 text-center mt-10">

    <div>
      <h3 className="text-3xl text-[#C5AC7D]">Premium</h3>
      <p>Vehicles</p>
    </div>

    <div>
      <h3 className="text-3xl text-[#C5AC7D]">100%</h3>
      <p>Dedication</p>
    </div>

    <div>
      <h3 className="text-3xl text-[#C5AC7D]">Exclusive</h3>
      <p>Experience</p>
    </div>

  </div>

</section>


<section id="contact" className="p-10 text-center">

  <p className="text-[#C5AC7D]">
    GET IN TOUCH
  </p>

  <h2 className="text-4xl font-bold mt-4">
    Contact Us
  </h2>

  <p className="text-gray-400 mt-4">
    Your next exceptional vehicle awaits.
  </p>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">

    <div className="bg-neutral-900 p-8">
      <h3 className="text-xl text-[#C5AC7D]">Phone</h3>
      <p className="mt-4">+389 70 XXX XXX</p>
    </div>

    <div className="bg-neutral-900 p-8">
      <h3 className="text-xl text-[#C5AC7D]">Email</h3>
      <p className="mt-4">info@kavallo.example</p>
    </div>

    <div className="bg-neutral-900 p-8">
      <h3 className="text-xl text-[#C5AC7D]">Opening Hours</h3>
      <p className="mt-4">Monday - Saturday</p>
      <p>09:00 - 18:00</p>
    </div>

  </div>

</section>


<footer className="border-t border-gray-800 p-8 text-center">

  <h2 className="text-2xl font-bold text-[#C5AC7D]">
    KAVALLO MOTORS
  </h2>

  <p className="text-gray-400 mt-3">
    Luxury. Performance. Exclusivity.
  </p>

  <p className="text-gray-500 text-sm mt-6">
    © 2026 Kavallo Motors. All rights reserved.
  </p>

</footer>


    </div>
  );
}