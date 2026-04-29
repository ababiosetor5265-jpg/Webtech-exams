import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import Link from "next/link";
import InterestButton from "@/components/InterestButton";

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const session = await auth();
  const { q, category } = await searchParams;
  const query = q || "";
  const activeCategory = category || "";

  const listings = await prisma.listing.findMany({
    where: {
      AND: [
        {
          OR: [
            { title: { contains: query } },
            { description: { contains: query } },
          ],
        },
        activeCategory ? { category: activeCategory } : {},
      ],
    },
    include: { user: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-gray-900">Marketplace Feed</h1>
        <Link
          href="/create-listing"
          className="bg-indigo-600 text-white px-4 py-2 rounded-md font-medium hover:bg-indigo-700 transition"
        >
          Post a Listing
        </Link>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm flex flex-col md:flex-row gap-4">
        <form className="flex-1 flex gap-2">
          <input
            name="q"
            defaultValue={query}
            placeholder="Search listings..."
            className="flex-1 border border-gray-300 rounded-md px-3 py-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
          <button
            type="submit"
            className="bg-gray-100 px-4 py-2 rounded-md font-medium hover:bg-gray-200"
          >
            Search
          </button>
        </form>
        <div className="flex gap-2">
          <Link
            href="/dashboard"
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              !category ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            All
          </Link>
          <Link
            href="/dashboard?category=ITEM"
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              category === "ITEM" ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Items
          </Link>
          <Link
            href="/dashboard?category=SKILL"
            className={`px-4 py-2 rounded-md text-sm font-medium ${
              category === "SKILL" ? "bg-indigo-100 text-indigo-700" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            Skills
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {listings.map((listing) => (
          <div key={listing.id} className="bg-white border rounded-lg shadow-sm overflow-hidden flex flex-col">
            <div className="p-4 flex-1">
              <div className="flex justify-between items-start mb-2">
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  listing.category === "ITEM" ? "bg-blue-100 text-blue-800" : "bg-green-100 text-green-800"
                }`}>
                  {listing.category}
                </span>
                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  listing.status === "AVAILABLE" ? "bg-yellow-100 text-yellow-800" : "bg-gray-100 text-gray-800"
                }`}>
                  {listing.status}
                </span>
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-1">{listing.title}</h2>
              <p className="text-sm text-gray-500 mb-4 line-clamp-3">{listing.description}</p>
              <div className="text-sm text-gray-600">
                <p>Posted by: <span className="font-medium">{listing.user.name}</span></p>
                <p className="text-xs text-gray-400">{new Date(listing.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="p-4 border-t bg-gray-50 mt-auto">
              {session?.user && (session.user as any).id !== listing.userId ? (
                <InterestButton listingId={listing.id} />
              ) : (
                <div className="text-sm text-center text-gray-500 italic">
                  { (session?.user as any).id === listing.userId ? "Your listing" : "Sign in to express interest" }
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {listings.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No listings found. Be the first to post!</p>
        </div>
      )}
    </div>
  );
}
