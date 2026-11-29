"use client";

import { useEffect, useState } from "react";

const FEATURES = [
  {
    title: "Unlimited Tracked Clicks",
    text: "We don’t believe in making you suffer for your success: track as many clicks as you earn with our Pro plans!",
    image: "/image6.png",
  },
  {
    title: "Detailed Link Analytics",
    text: "Get actionable, detailed insights into your social media, emails, ads, and any other platforms where click-through matters.",
    image: "/image7.png",
  },
  {
    title: "Branded Domains",
    text: "Links shortened using your own custom domain are more professional, more trustworthy, and more clickable.",
    image: "/image8.png",
  },
  {
    title: "Fully Custom Links",
    text: "Create short links that put your brand front-and-center! Attaching your brand domain to TinyURL is quick and intuitive.",
    image: "/image9.png",
  },
  {
    title: "Bulk Short URLs",
    text: "Need tons of unique, rule-based links quickly? Shorten several links in a single go using our platform or API.",
    image: "/image10.png",
  },
  {
    title: "Link Management",
    text: "Worried about finding one or two essential links in a tide of thousands? We solve that with intuitive management features.",
    image: "/image11.png",
  },
];

export default function FeatureShowcase() {
  const [current, setCurrent] = useState(0);

  // auto-advance every 5 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((index) => (index + 1) % FEATURES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  function renderCard(feature, index) {
    return (
      <div
        key={feature.title}
        className={`feature-card${current === index ? " active" : ""}`}
        onMouseEnter={() => setCurrent(index)}
      >
        <h3>{feature.title}</h3>
        <p>{feature.text}</p>
      </div>
    );
  }

  return (
    <div className="fifth">
      <section className="features-showcase">
        <div className="feature-column">
          {FEATURES.slice(0, 3).map((feature, i) => renderCard(feature, i))}
        </div>

        <div className="feature-image">
          <img
            id="main-image"
            src={FEATURES[current].image}
            alt="Feature illustration"
          />
        </div>

        <div className="feature-column">
          {FEATURES.slice(3).map((feature, i) => renderCard(feature, i + 3))}
        </div>
      </section>
    </div>
  );
}
