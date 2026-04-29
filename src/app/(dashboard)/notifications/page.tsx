import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import MarkReadButton from "@/components/MarkReadButton";

export default async function NotificationsPage() {
  const session = await auth();
  if (!session?.user) redirect("/login");

  const userId = (session.user as any).id;

  const notifications = await prisma.notification.findMany({
    where: { receiverId: userId },
    include: {
      sender: true,
      listing: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h1 className="text-2xl font-bold mb-6">Notifications</h1>
      <div className="space-y-4">
        {notifications.length > 0 ? (
          notifications.map((notif) => (
            <div
              key={notif.id}
              className={`p-4 rounded-lg border flex justify-between items-center ${
                notif.isRead ? "bg-gray-50 border-gray-200" : "bg-indigo-50 border-indigo-200"
              }`}
            >
              <div>
                <p className="font-medium text-gray-900">{notif.message}</p>
                <div className="flex gap-4 mt-1 text-xs text-gray-500">
                  <span>From: {notif.sender.name} ({notif.sender.email})</span>
                  <span>{new Date(notif.createdAt).toLocaleString()}</span>
                </div>
              </div>
              {!notif.isRead && <MarkReadButton id={notif.id} />}
            </div>
          ))
        ) : (
          <p className="text-gray-500 text-center py-8">No notifications yet.</p>
        )}
      </div>
    </div>
  );
}
