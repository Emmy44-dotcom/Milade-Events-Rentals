

"use client";

import { useState } from "react";

const products = [
  { name: "Event Canopies", category: "Canopies", price: "Contact for price", emoji: "⛺", description: "Quality canopies for weddings, parties and outdoor events." },
  { name: "Plastic Chairs", category: "Chairs", price: "Contact for price", emoji: "🪑", description: "Clean and comfortable chairs for every occasion." },
  { name: "Event Tables", category: "Tables", price: "Contact for price", emoji: "🪵", description: "Tables for dining, meetings and celebrations." },
  { name: "Luxury Decorations", category: "Decoration", price: "Contact for price", emoji: "✨", description: "Beautiful decorations to make your event special." },
  { name: "Wedding Packages", category: "Packages", price: "Contact for price", emoji: "💍", description: "Elegant event rental packages for weddings." },
  { name: "Party Packages", category: "Packages", price: "Contact for price", emoji: "🎉", description: "Everything you need to celebrate in style." },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = ["All", "Canopies", "Chairs", "Tables", "Decoration", "Packages"];

  const filtered = products.filter((item) =>
    (category === "All" || item.category === category) &&
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const whatsapp = (item) => {
    const message = `Hello Milade Rentals, I am interested in renting ${item}. Please send me details and prices.`;
    window.open(`https://wa.me/2348035021947?text=${encodeURIComponent(message)}`, "_blank");
  };

  return (
    <main>
      <header className="navbar">
        <a href="#" className="logo">M<span>R</span></a>
        <a className="nav-contact" href="https://wa.me/2348035021947">Contact Us</a>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO MILADE RENTALS</p>
          <h1>Make Every Event <span>Unforgettable.</span></h1>
          <p className="hero-text">
            Your trusted partner for quality event rentals, beautiful
            decorations and unforgettable celebrations.
          </p>
          <a className="primary-btn" href="#rentals">Explore Rentals →</a>
        </div>
        <div className="hero-art">
          <div className="hero-circle">✦</div>
          <div className="hero-icon">🎪</div>
          <p>Celebrate beautifully.</p>
        </div>
      </section>

      <section className="features">
        <div><strong>01</strong><p>Quality Rentals</p></div>
        <div><strong>02</strong><p>Beautiful Setups</p></div>
        <div><strong>03</strong><p>Easy Booking</p></div>
      </section>

      <section className="catalogue" id="rentals">
        <div className="section-heading">
          <p className="eyebrow">OUR COLLECTION</p>
          <h2>Explore Our Rentals</h2>
          <p>Find everything you need for your next celebration.</p>
        </div>

        <input
          className="search"
          placeholder="Search rentals..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="categories">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={category === item ? "active" : ""}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="products">
          {filtered.map((item) => (
            <article className="product-card" key={item.name}>
              <div className="product-art">{item.emoji}</div>
              <div className="product-info">
                <span className="product-category">{item.category}</span>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <div className="product-bottom">
                  <strong>{item.price}</strong>
                  <button onClick={() => whatsapp(item.name)}>Book Now ↗</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta">
        <p className="eyebrow">LET'S MAKE IT SPECIAL</p>
        <h2>Your Perfect Event Starts Here.</h2>
        <p>Talk to us today and let's plan something beautiful.</p>
        <a href="https://wa.me/2348035021947?text=Hello%20Milade%20Rentals%2C%20I%20want%20to%20make%20an%20enquiry." className="primary-btn">Chat With Us on WhatsApp</a>
      </section>

      <footer>
        <h2>MILADE RENTALS</h2>
        <p>Making your celebrations beautiful.</p>
        <a href="https://wa.me/2348035021947">WhatsApp: 08035021947</a>
        <p className="copyright">© 2026 Milade Rentals. All rights reserved.</p>
      </footer>
    </main>
  );
}
