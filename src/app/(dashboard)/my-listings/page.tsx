import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import StatusUpdateButton from "@/components/StatusUpdateButton";

export default async function MyListingsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const userId = (session.user as any).id;

  const listings = await prisma.listing.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">My Listings</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {listings.map((listing) => (
          <div key={listing.id} className="bg-white border rounded-lg p-4 shadow-sm flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold px-2 py-1 rounded-full bg-blue-100 text-blue-800">
                {listing.category}
              </span>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                listing.status === "AVAILABLE" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"
              }`}>
                {listing.status}
              </span>
            </div>
            <h2 className="text-xl font-bold mb-1">{listing.title}</h2>
            <p className="text-sm text-gray-500 mb-4 flex-1">{listing.description}</p>
            <div className="pt-4 border-t flex gap-2">
              <StatusUpdateButton id={listing.id} currentStatus={listing.status} />
            </div>
          </div>
        ))}
        {listings.length === 0 && (
          <p className="text-gray-500 col-span-full text-center py-12">You haven&apos;t posted anything yet.</p>
        )}
      </div>
    </div>
  );
}
