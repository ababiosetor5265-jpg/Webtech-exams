import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import AdminModerationList from "@/components/AdminModerationList";

export default async function AdminDashboard() {
  const session = await auth();
  if (!session?.user || !(session.user as any).isAdmin) {
    redirect("/dashboard");
  }

  const [userCount, listingCount, interactionCount, listings] = await Promise.all([
    prisma.user.count(),
    prisma.listing.count(),
    prisma.notification.count(),
    prisma.listing.findMany({
      include: { user: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 font-medium uppercase">Total Users</p>
          <p className="text-3xl font-bold text-indigo-600">{userCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 font-medium uppercase">Total Listings</p>
          <p className="text-3xl font-bold text-indigo-600">{listingCount}</p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <p className="text-sm text-gray-500 font-medium uppercase">Total Interactions</p>
          <p className="text-3xl font-bold text-indigo-600">{interactionCount}</p>
        </div>
      </div>

      {/* Moderation Section */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-bold">Moderation Queue</h2>
        </div>
        <AdminModerationList listings={listings} />
      </div>
    </div>
  );
}
