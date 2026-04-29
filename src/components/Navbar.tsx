import Link from "next/link";
import { auth, signOut } from "@/auth";

export default async function Navbar() {
  const session = await auth();

  return (
    <nav className="bg-indigo-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold">
              ACITY CONNECT
            </Link>
            <div className="ml-10 flex items-baseline space-x-4">
              <Link href="/dashboard" className="hover:bg-indigo-500 px-3 py-2 rounded-md text-sm font-medium">
                Feed
              </Link>
              {session && (
                <>
                  <Link href="/profile" className="hover:bg-indigo-500 px-3 py-2 rounded-md text-sm font-medium">
                    Profile
                  </Link>
                  <Link href="/my-listings" className="hover:bg-indigo-500 px-3 py-2 rounded-md text-sm font-medium">
                    My Listings
                  </Link>
                  <Link href="/notifications" className="hover:bg-indigo-500 px-3 py-2 rounded-md text-sm font-medium">
                    Notifications
                  </Link>
                  {(session.user as any).isAdmin && (
                    <Link href="/admin" className="bg-red-500 hover:bg-red-400 px-3 py-2 rounded-md text-sm font-medium">
                      Admin
                    </Link>
                  )}
                </>
              )}
            </div>
          </div>
          <div className="flex items-center">
            {session ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm font-medium">{session.user?.name}</span>
                <form
                  action={async () => {
                    "use server";
                    await signOut({ redirectTo: "/login" });
                  }}
                >
                  <button className="bg-indigo-700 hover:bg-indigo-800 px-3 py-2 rounded-md text-sm font-medium">
                    Sign Out
                  </button>
                </form>
              </div>
            ) : (
              <Link href="/login" className="bg-indigo-700 hover:bg-indigo-800 px-3 py-2 rounded-md text-sm font-medium">
                Sign In
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
