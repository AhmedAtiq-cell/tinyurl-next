"use client";

import { useState } from "react";

const FAQS = [
  {
    question: "What Is a URL Shortener?",
    answer: "A URL shortener, also known as a link shortener, is a useful tool that trims long and intricate URLs into shorter and more understandable links.",
  },
  {
    question: "How Does a URL Shortener Work?",
    answer: "URL shorteners work like simple signposts: they create new links (redirects) that serve the single purpose of bouncing users to an eventual destination. Since all URLs are essentially just instructions for where your web browser should send you online, you can think of shortening a URL as turning geographic coordinates into handy, easy-to-understand street addresses.",
  },
  {
    question: "What Are the Benefits of Using a Short URL?",
    answer: (
      <>
        Brands, organizations, and individuals use link shorteners to make
        sharing links more convenient. They make it possible to fit links into
        emails, social media posts, print materials, billboards, or even make it
        so links can be read aloud on audio-dependent media like podcasts.
        <br />
        With our paid plans, you can even shorten links using your own brand’s
        domain, and then track detailed click analytics for sharper, faster
        decision-making!
      </>
    ),
  },
  {
    question: "What Is a Custom URL Shortener?",
    answer: "A custom URL shortener (also known as a branded URL shortener) is a link shortener that lets you use a personalized domain in place of a default like tinyurl.com. These fully custom or branded links are great for building trust with audiences, earning higher click-through rates, giving more information about a link’s destination, and improving brand recall.",
  },
  {
    question: "How Do I Shorten a URL for Free?",
    answer: "You can shorten a URL for free using TinyURL’s link shortening platform. The process is incredibly straightforward: Just visit our URL shortener tool on your browser of choice, key in your long URL into the indicated field, and generate a shortened URL by clicking the 'Shorten URL' button. If you’re feeling creative, you can try and attach a unique back half (ex. tinyurl.com/example) by using the ‘Alias’ field.",
  },
  {
    question: "How Do I Know Your Service Is Reliable and Scalable?",
    answer: "TinyURL is a cutting-edge link-shortening platform that caters to a broad user base looking for a robust method to shorten and brand links. Our platform is trusted by big brands around the world for creating links that are safe, reliable, and never expire. We’ve created billions of short, branded links so far!",
  },
  {
    question: "Can I Use a Domain I Already Own?",
    answer: "Certainly, you can! We pride ourselves on offering personalization features and flexibility so users can create fully customized links. Our paid plans let you register or import top-level domains (example.com) or subdomains (subdomain.example.com) provided they don’t have web content built on top of them.",
  },
];

export default function Faq() {
  // indexes of the questions that are currently open (several can be open at once)
  const [openItems, setOpenItems] = useState([]);

  function toggle(index) {
    setOpenItems((items) =>
      items.includes(index)
        ? items.filter((item) => item !== index)
        : [...items, index]
    );
  }

  return (
    <div className="seventh">
      <div className="faq-section">
        <div className="faq-heading">
          <h1>
            Frequently<br /> Asked<br /> Questions
          </h1>
        </div>

        <div className="faq-questions">
          {FAQS.map((faq, index) => {
            const isOpen = openItems.includes(index);

            return (
              <div key={faq.question} className={`faq-item${isOpen ? " active" : ""}`}>
                <div className="faq-question" onClick={() => toggle(index)}>
                  <h3>{faq.question}</h3>
                  <span className="arrow">{isOpen ? "⌃" : "⌄"}</span>
                </div>
                <div
                  className="faq-answer"
                  style={{ display: isOpen ? "block" : "none" }}
                >
                  <p>{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
