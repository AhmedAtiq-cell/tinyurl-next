"use client";

import { useState } from "react";
import QRCode from "qrcode";
import DomainPicker from "./DomainPicker";

const QR_OPTIONS = { errorCorrectionLevel: "H" };
const API_URL = process.env.NEXT_PUBLIC_API_URL;

async function shortenUrl(longUrl) {
  const response = await fetch(`${API_URL}/save`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ longUrl }),
  });

  const data = await response.json();

  if (!response.ok || !data.ok) {
    throw new Error("Unable to shorten this URL.");
  }
  return data.shortURL;
}

function makeQrPreview(url) {
  return QRCode.toDataURL(url, { ...QR_OPTIONS, width: 132, margin: 1 });
}

function downloadFile(href, filename) {
  const link = document.createElement("a");
  link.href = href;
  link.download = filename;
  link.click();
}

export default function Shortener() {
  const [tab, setTab] = useState("shorten"); // "shorten" | "qr"
  const [view, setView] = useState("form"); // "form" | "shortenResult" | "qrResult"

  const [longUrl, setLongUrl] = useState("");
  const [qrUrl, setQrUrl] = useState("");

  const [shortResult, setShortResult] = useState({ original: "", short: "" });
  const [qrResult, setQrResult] = useState({ original: "", short: "", preview: "" });

  const [copied, setCopied] = useState(false);
  const [qrCopied, setQrCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  function switchTab(next) {
    setTab(next);
    setView("form");
  }

  async function handleShorten(event) {
    event.preventDefault();
    const url = longUrl.trim();

    if (url === "") {
      alert("Please enter a URL.");
      return;
    }

    setLoading(true);
    try {
      const short = await shortenUrl(url);
      const preview = await makeQrPreview(short);

      setShortResult({ original: url, short });
      setQrResult({ original: url, short, preview });
      setCopied(false);
      setView("shortenResult");
    } catch (error) {
      console.error("Shorten error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleGenerateQr(event) {
    event.preventDefault();
    const url = qrUrl.trim();

    if (url === "") {
      alert("Please enter a URL.");
      return;
    }

    setLoading(true);
    try {
      const short = await shortenUrl(url);
      const preview = await makeQrPreview(short);

      setQrResult({ original: url, short, preview });
      setQrCopied(false);
      setView("qrResult");
    } catch (error) {
      console.error("QR generation error:", error);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function copyText(text, setFlag) {
    try {
      await navigator.clipboard.writeText(text);
      setFlag(true);
    } catch (error) {
      console.error("Copy failed:", error);
      alert("Unable to copy the link.");
    }
  }

  async function handleShare() {
    const url = shortResult.short;

    if (navigator.share) {
      try {
        await navigator.share({ title: "My shortened link", url });
      } catch (error) {
        console.log("Sharing cancelled or unavailable:", error);
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert("Sharing isn't supported here. Link copied instead!");
      } catch (error) {
        alert("Unable to share or copy the link.");
      }
    }
  }

  function handleShortenAnother() {
    setView("form");
    setTab("shorten");
    setLongUrl("");
    setShortResult({ original: "", short: "" });
    setCopied(false);

    document
      .querySelector(".shortener")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  function handleGenerateAnother() {
    setView("form");
    setTab("qr");
    setQrUrl("");
  }

  async function handleDownloadPng() {
    const dataUrl = await QRCode.toDataURL(qrResult.short, {
      ...QR_OPTIONS,
      width: 1000,
      margin: 4,
    });
    downloadFile(dataUrl, "my-qr-code.png");
  }

  async function handleDownloadSvg() {
    const svg = await QRCode.toString(qrResult.short, {
      ...QR_OPTIONS,
      type: "svg",
      margin: 4,
    });
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);

    downloadFile(url, "my-qr-code.svg");
    URL.revokeObjectURL(url);
  }

  return (
    <div className="shortener">
      <div className="tabs">
        <button
          id="shorten-tab"
          className={tab === "shorten" ? "active" : ""}
          onClick={() => switchTab("shorten")}
        >
          <p>
            <i className="fa-solid fa-paperclip"></i>&ensp;&ensp;<b>Shorten a Link</b>
          </p>
        </button>
        <button
          id="qr-tab"
          className={tab === "qr" ? "active" : ""}
          onClick={() => switchTab("qr")}
        >
          <p>
            <i className="fa-solid fa-qrcode"></i>
            <b>Generate QR Code</b>
          </p>
        </button>
      </div>

      {view === "form" && tab === "shorten" && (
        <div className="url-shortener">
          <p className="long-url1">
            <i className="fa-solid fa-location-arrow"></i>
            <b>&ensp;Long URL&ensp; *</b>
          </p>
          <input
            type="url"
            id="long-url2"
            placeholder="Paste long URL here"
            value={longUrl}
            onChange={(event) => setLongUrl(event.target.value)}
          />
          <br />
          <div className="domain-alias-row">
            <div className="domain-container">
              <p className="domain1">
                <i className="fa-solid fa-globe"></i>
                <b>Domain</b>
              </p>
              <DomainPicker id="domain-select" />
            </div>
            <span className="slash">/</span>
            <div className="alias-container">
              <p>
                <i className="fa-solid fa-pen"></i>
                <b>Alias (optional)</b>
              </p>
              <input type="text" id="alias" placeholder="Add alias here" />
              <p className="alias-hint">Must be at least 5 characters</p>
            </div>
          </div>
          <div className="shorten-button">
            <a href="#" className="shorten-link" onClick={handleShorten}>
              {loading ? "Shortening..." : "Shorten Link"}
            </a>
          </div>
          <p className="terms">
            By clicking Shorten Link, you agree with our{" "}
            <a href="#">Terms of Service</a>,{" "}
            <a href="#">
              Privacy
              <br />
              Policy
            </a>
            , and <a href="#">Use of Cookies</a>.
          </p>
        </div>
      )}

      {view === "form" && tab === "qr" && (
        <div className="qr-code" style={{ display: "block" }}>
          <p className="long-url1">
            <i className="fa-solid fa-map-pin"></i>
            <b>&ensp;Destination URL&ensp; *</b>
          </p>
          <input
            type="url"
            id="qr-long-url1"
            placeholder="Paste long URL here"
            value={qrUrl}
            onChange={(event) => setQrUrl(event.target.value)}
          />
          <br />
          <div className="domain-alias-row">
            <div className="domain-container">
              <p className="domain1">
                <i className="fa-solid fa-globe"></i>
                <b>Domain</b>
              </p>
              <DomainPicker id="qr-domain-select" />
            </div>
            <span className="slash">/</span>
            <div className="alias-container">
              <p>
                <i className="fa-solid fa-pen"></i>
                <b>Alias (optional)</b>
              </p>
              <input type="text" id="qr-alias" placeholder="Add alias here" />
              <p className="alias-hint">Must be at least 5 characters</p>
            </div>
          </div>
          <div className="shorten-button">
            <a href="#" className="shorten-link" onClick={handleGenerateQr}>
              {loading ? "Generating..." : "Generate QR Code"}
            </a>
          </div>
          <p className="terms">
            By clicking Generate QR Code, you agree with our{" "}
            <a href="#">Terms of Service</a>,{" "}
            <a href="#">
              <br />
              Privacy Policy
            </a>
            , and <a href="#">Use of Cookies</a>.
          </p>
        </div>
      )}

      {view === "shortenResult" && (
        <div className="shorten-result" style={{ display: "block" }}>
          <p className="result-heading">Your shortened link is ready!</p>

          <p className="result-label">Long URL</p>
          <p id="original-url">{shortResult.original}</p>

          <p className="result-label">✨ TinyURL Link</p>
          <input
            type="text"
            id="generated-short-url"
            value={shortResult.short}
            readOnly
          />

          <div className="result-actions">
            <button
              id="visit-url"
              onClick={() =>
                window.open(shortResult.short, "_blank", "noopener,noreferrer")
              }
            >
              ↗ Visit URL
            </button>
            <button
              id="qr-action"
              onClick={() => {
                setTab("qr");
                setQrCopied(false);
                setView("qrResult");
              }}
            >
              ▦ QR
            </button>
            <button id="share-url" onClick={handleShare}>
              ● Share
            </button>
            <button
              id="copy-short-url"
              onClick={() => copyText(shortResult.short, setCopied)}
            >
              {copied ? "Copied!" : "▣ Copy"}
            </button>
          </div>

          <button id="shorten-another" onClick={handleShortenAnother}>
            Shorten Another Link
          </button>
        </div>
      )}

      {view === "qrResult" && (
        <div className="qr-result" style={{ display: "block" }}>
          <div className="qr-main-row">
            <div className="qr-image" id="qr-image">
              {qrResult.preview && (
                <img src={qrResult.preview} width={132} height={132} alt="QR code" />
              )}
            </div>

            <div className="qr-download">
              <p>Download your QR Code</p>
              <button id="download-svg" onClick={handleDownloadSvg}>
                Download SVG
              </button>
              <button id="download-png" onClick={handleDownloadPng}>
                Download PNG
              </button>
            </div>
          </div>

          <div className="qr-url-details">
            <div className="qr-url-row">
              <p>Destination URL:</p>
              <span id="qr-original-url">{qrResult.original}</span>
            </div>

            <div className="qr-url-row">
              <p>TinyURL Link:</p>
              <div className="qr-short-url">
                <input
                  type="text"
                  id="qr-generated-url"
                  value={qrResult.short}
                  readOnly
                />
                <button
                  id="qr-copy"
                  onClick={() => copyText(qrResult.short, setQrCopied)}
                >
                  {qrCopied ? "Copied!" : "Copy"}
                </button>
              </div>
            </div>

            <button id="generate-another" onClick={handleGenerateAnother}>
              Generate another
            </button>
          </div>
        </div>
      )}
    </div>
  );
};