
"use client";

import { useState } from "react";

const products = [
  {
    name: "Event Canopies",
    category: "Canopies",
    description: "Beautiful outdoor canopies for weddings, parties and special occasions.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
  },
  {
    name: "Plastic Chairs",
    category: "Chairs",
    description: "Comfortable seating arrangements for all kinds of events.",
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=900",
  },
  {
    name: "Event Tables",
    category: "Tables",
    description: "Quality tables for celebrations, dining and gatherings.",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
  },
  {
    name: "Luxury Decorations",
    category: "Decoration",
    description: "Beautiful decorations to give your event a special touch.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
  },
  {
    name: "Wedding Packages",
    category: "Packages",
    description: "Elegant setups and rental packages for your big day.",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
  },
  {
    name: "Birthday Packages",
    category: "Packages",
    description: "Make your birthday celebration unforgettable.",
    image: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=900",
  },
];

const categories = ["All", "Canopies", "Chairs", "Tables", "Decoration", "Packages"];

export default function Home() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = products.filter((item) => {
    const matchesCategory = active === "All" || item.category === active;
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const book = (name) => {
    const message = `Hello Milade Rentals, I am interested in renting ${name}. Please send me more details and prices.`;
    window.open(
      `https://wa.me/2348035021947?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <main>
      <header className="topbar">
        <a className="logo" href="#">M<span>ILADE</span></a>
        <a className="nav-book" href="https://wa.me/2348035021947">Contact Us</a>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO MILADE RENTALS</p>
          <h1>Make Every Event <span>Unforgettable.</span></h1>
          <p className="hero-text">
            Quality canopies, chairs, tables and beautiful event setups
            for weddings, birthdays and special celebrations.
          </p>
          <button onClick={() => book("event rental services")}>
            Book Your Event →
          </button>
        </div>
      </section>

      <section className="catalogue">
        <div className="section-heading">
          <p className="eyebrow">OUR RENTAL COLLECTION</p>
          <h2>Explore Our Services</h2>
          <p>Everything you need to make your occasion special.</p>
        </div>

        <input
          className="search"
          placeholder="Search for canopies, chairs, tables..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filters">
          {categories.map((category) => (
            <button
              key={category}
              className={active === category ? "filter active" : "filter"}
              onClick={() => setActive(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="products">
          {filtered.map((item) => (
            <article className="product-card" key={item.name}>
              <img src={item.image} alt={item.name} />
              <div className="product-info">
                <p className="category">{item.category}</p>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <button onClick={() => book(item.name)}>
                  Book Now →
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <p className="eyebrow">LET'S MAKE IT SPECIAL</p>
        <h2>Your Perfect Event Starts Here.</h2>
        <p>Contact us today to discuss your event rental needs.</p>
        <button onClick={() => book("event rental services")}>
          Chat With Us on WhatsApp
        </button>
      </section>

      <footer>
        <h2>MILADE RENTALS</h2>
        <p>Making your special moments unforgettable.</p>
        <p>© 2026 Milade Rentals. All rights reserved.</p>
      </footer>
    </main>
  );
}
