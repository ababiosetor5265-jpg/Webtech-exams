"use client";

import { useRouter } from "next/navigation";

export default function StatusUpdateButton({ id, currentStatus }: { id: string; currentStatus: string }) {
  const router = useRouter();

  const handleUpdate = async (newStatus: string) => {
    await fetch(`/api/listings/${id}/status`, {
      method: "POST",
      body: JSON.stringify({ status: newStatus }),
      headers: { "Content-Type": "application/json" },
    });
    router.refresh();
  };

  return (
    <div className="flex gap-2 w-full">
      {currentStatus === "AVAILABLE" ? (
        <>
          <button
            onClick={() => handleUpdate("SOLD")}
            className="flex-1 bg-green-600 text-white py-1 px-3 rounded text-sm hover:bg-green-700"
          >
            Mark as Sold
          </button>
          <button
            onClick={() => handleUpdate("SWAPPED")}
            className="flex-1 bg-blue-600 text-white py-1 px-3 rounded text-sm hover:bg-blue-700"
          >
            Mark as Swapped
          </button>
        </>
      ) : (
        <button
          onClick={() => handleUpdate("AVAILABLE")}
          className="flex-1 bg-gray-600 text-white py-1 px-3 rounded text-sm hover:bg-gray-700"
        >
          Mark as Available
        </button>
      )}
    </div>
  );
}
