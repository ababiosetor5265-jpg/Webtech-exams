import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export default async function ProfilePage() {
  const session = await auth();
  if (!session?.user?.email) redirect("/login");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });

  if (!user) redirect("/login");

  async function updateProfile(formData: FormData) {
    "use server";
    const session = await auth();
    if (!session?.user?.email) return;

    const name = formData.get("name") as string;
    const bio = formData.get("bio") as string;
    const skillsOffered = formData.get("skillsOffered") as string;
    const skillsNeeded = formData.get("skillsNeeded") as string;

    await prisma.user.update({
      where: { email: session.user.email },
      data: { name, bio, skillsOffered, skillsNeeded },
    });

    revalidatePath("/profile");
  }

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <h1 className="text-2xl font-bold mb-6">Your Profile</h1>
      <form action={updateProfile} className="space-y-6 max-w-2xl">
        <div>
          <label className="block text-sm font-medium text-gray-700">Full Name</label>
          <input
            name="name"
            defaultValue={user.name || ""}
            className="mt-1 block w-full rounded-md border-gray-300 border p-2 focus:ring-indigo-500 focus:border-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Bio</label>
          <textarea
            name="bio"
            rows={3}
            defaultValue={user.bio || ""}
            className="mt-1 block w-full rounded-md border-gray-300 border p-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="Tell us a bit about yourself..."
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Skills Offered</label>
          <input
            name="skillsOffered"
            defaultValue={user.skillsOffered || ""}
            className="mt-1 block w-full rounded-md border-gray-300 border p-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g. Web Development, Photography, Tutoring"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Skills Needed</label>
          <input
            name="skillsNeeded"
            defaultValue={user.skillsNeeded || ""}
            className="mt-1 block w-full rounded-md border-gray-300 border p-2 focus:ring-indigo-500 focus:border-indigo-500"
            placeholder="e.g. Graphic Design, Guitar Lessons"
          />
        </div>
        <button
          type="submit"
          className="w-full inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Save Profile
        </button>
      </form>
    </div>
  );
}
