import Link from "next/link";
import { auth } from "@/auth";

export default async function HomePage() {
  const session = await auth();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="bg-indigo-600 text-white py-4 px-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold">ACITY CONNECT</h1>
        <div className="space-x-4">
          {session ? (
            <Link href="/dashboard" className="bg-white text-indigo-600 px-4 py-2 rounded-md font-medium">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" className="hover:underline">Login</Link>
              <Link href="/register" className="bg-white text-indigo-600 px-4 py-2 rounded-md font-medium">
                Register
              </Link>
            </>
          )}
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center text-center p-8 bg-gray-50">
        <h2 className="text-5xl font-extrabold text-gray-900 mb-6">
          Smart Campus Marketplace & Skill Exchange
        </h2>
        <p className="text-xl text-gray-600 max-w-2xl mb-10">
          Trade second-hand items and exchange skills within the Academic City community.
          Secure, exclusive, and built for students.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-2xl font-bold mb-4 text-indigo-600">Marketplace</h3>
            <p className="text-gray-500">Buy and sell textbooks, electronics, and other campus essentials.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-md border border-gray-100">
            <h3 className="text-2xl font-bold mb-4 text-green-600">Skill Exchange</h3>
            <p className="text-gray-500">Offer your expertise and find the help you need from fellow students.</p>
          </div>
        </div>
      </main>

      <footer className="bg-gray-900 text-gray-400 py-8 px-8 text-center text-sm">
        <p>&copy; 2026 ACity Connect. Restricted to Academic City University College.</p>
      </footer>
    </div>
  );
}
