"use client";

import { useState } from "react";

export default function DomainPicker({ id }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="domain-picker">
      <button
        type="button"
        className="domain-select"
        id={id}
        onClick={() => setOpen((value) => !value)}
      >
        <span>tinyurl.com</span>
        <span>⌄</span>
      </button>
      <div className="domain-menu" style={{ display: open ? "block" : "none" }}>
        <div className="domain-option">tinyurl.com</div>
        <button type="button" className="add-domain">
          🔒 Add Domain
        </button>
      </div>
    </div>
  );
}
