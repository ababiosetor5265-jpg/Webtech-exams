"use client";

import { useState } from "react";

export default function InterestButton({ listingId }: { listingId: string }) {
  const [interested, setInterested] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/interest", {
        method: "POST",
        body: JSON.stringify({ listingId }),
        headers: { "Content-Type": "application/json" },
      });

      if (res.ok) {
        setInterested(true);
      }
    } catch (err) {
      console.error("Failed to express interest");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={interested || loading}
      className={`w-full py-2 px-4 rounded-md font-medium text-sm transition ${
        interested
          ? "bg-green-100 text-green-700 cursor-default"
          : "bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50"
      }`}
    >
      {loading ? "Processing..." : interested ? "Interest Sent!" : "I'm Interested"}
    </button>
  );
}
