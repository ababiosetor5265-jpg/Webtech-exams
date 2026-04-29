"use client";

import { useRouter } from "next/navigation";

export default function MarkReadButton({ id }: { id: string }) {
  const router = useRouter();

  const handleMarkRead = async () => {
    await fetch(`/api/notifications/${id}/read`, { method: "POST" });
    router.refresh();
  };

  return (
    <button
      onClick={handleMarkRead}
      className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
    >
      Mark as Read
    </button>
  );
}
