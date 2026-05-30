"use client";
import Link from "next/link";


import { signOut } from "firebase/auth";
import { useRouter } from "next/navigation";

import { auth } from "@/firebase/config";





export default function AdminDashboardPage() {

const router = useRouter();

const handleLogout = async () => {
  try {
    await signOut(auth);
    router.push("/admin/login");
  } catch (error) {
    console.error(error);
  }
};

  return (
    <main className="min-h-screen bg-[#FAF7F2]">

      {/* Top Bar */}
      <header className="bg-white border-b border-[#E8E1D5]">

        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

          <div className="flex items-center gap-4">

            <div className="bg-white border border-[#E8E1D5] rounded-xl p-2">
              <img
                src="/logo.png"
                alt="Kalyan DJ Sounds & Events"
                className="w-10 h-10 object-contain"
              />
            </div>

            <div>

              <h2 className="text-xl font-serif text-[#0F172A]">
                Kalyan DJ Sounds & Events
              </h2>

              <p className="text-sm text-gray-500">
                Admin Panel
              </p>

            </div>

          </div>

         <button
  onClick={handleLogout}
  className="
    border
    border-[#D4AF37]
    text-[#D4AF37]
    px-5
    py-2.5
    rounded-xl
    font-medium
    hover:bg-[#D4AF37]
    hover:text-white
    transition
  "
>
  Logout
</button>

        </div>

      </header>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-6 py-12">

        {/* Welcome */}
        <div className="mb-12">

          <p className="uppercase tracking-[4px] text-[#D4AF37] text-sm font-medium mb-3">
            Dashboard
          </p>

          <h1 className="text-5xl md:text-6xl font-serif text-[#0F172A] mb-4">
            Welcome Back
          </h1>

          <p className="text-gray-600 text-lg">
            Manage decorations and DJ setup collections.
          </p>

        </div>

        {/* Main Cards */}
        <div className="grid lg:grid-cols-2 gap-8">

         {/* Decorations */}
<div
  className="
    bg-white
    rounded-[32px]
    p-10
    shadow-sm
    border
    border-[#EEE7DA]
    hover:border-[#D4AF37]
    hover:shadow-xl
    hover:-translate-y-1
    transition
    h-full
  "
>

  <div
    className="
      w-16
      h-16
      rounded-2xl
      bg-[#FFF7E0]
      flex
      items-center
      justify-center
      text-3xl
      mb-8
    "
  >
    🎨
  </div>

  <h2 className="text-4xl font-serif text-[#0F172A] mb-4">
    Decorations
  </h2>

  <p className="text-gray-600 text-lg leading-relaxed mb-10">
    Add, edit, delete and manage all decoration collections displayed on your website.
  </p>

  <div className="flex gap-3">

    <Link
      href="/admin/decorations"
      className="
        flex-1
        text-center
        py-3
        rounded-xl
        bg-[#D4AF37]
        text-white
        font-medium
        text-sm
        hover:opacity-90
        transition
      "
    >
      Single Upload
    </Link>

    <Link
      href="/admin/decorations/bulk"
      className="
        flex-1
        text-center
        py-3
        rounded-xl
        bg-[#F5E6B3]
        text-[#8B6B00]
        font-medium
        text-sm
        hover:bg-[#EFD98A]
        transition
      "
    >
      Bulk Upload
    </Link>

  </div>

</div>
          {/* DJ Setups */}
          <Link href="/admin/dj-setups">

            <div
              className="
                bg-white
                rounded-[32px]
                p-10
                shadow-sm
                border
                border-[#EEE7DA]
                hover:border-[#D4AF37]
                hover:shadow-xl
                hover:-translate-y-1
                transition
                cursor-pointer
                h-full
              "
            >

              <div
                className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-[#FFF7E0]
                  flex
                  items-center
                  justify-center
                  text-3xl
                  mb-8
                "
              >
                🎵
              </div>

              <h2 className="text-4xl font-serif text-[#0F172A] mb-4">
                DJ Setups
              </h2>

              <p className="text-gray-600 text-lg leading-relaxed mb-10">
                Manage DJ setup images, sound systems and showcase collections for events.
              </p>

              <span
                className="
                  text-[#D4AF37]
                  font-medium
                  tracking-[2px]
                  uppercase
                  text-sm
                "
              >
                Open Management →
              </span>

            </div>

          </Link>

        </div>

        <Link href="/admin/categories">
  <div
    className="
      bg-white
      rounded-[32px]
      p-10
      shadow-sm
      border
      border-[#EEE7DA]
      hover:border-[#D4AF37]
      hover:shadow-xl
      hover:-translate-y-1
      transition
      cursor-pointer
      h-full
    "
  >
    <div
      className="
        w-16
        h-16
        rounded-2xl
        bg-[#FFF7E0]
        flex
        items-center
        justify-center
        text-3xl
        mb-8
      "
    >
      🏷️
    </div>


<h2 className="text-4xl font-serif text-[#0F172A] mb-4">
  Categories
</h2>

<p className="text-gray-600 text-lg leading-relaxed mb-10">
  Manage decoration categories used throughout the website.
</p>

<span
  className="
    text-[#D4AF37]
    font-medium
    tracking-[2px]
    uppercase
    text-sm
  "
>
  Open Management →
</span>


  </div>
</Link>


        {/* Quick Actions */}
        <div className="mt-10">

          <p className="uppercase tracking-[4px] text-[#D4AF37] text-sm font-medium mb-5">
            Quick Actions
          </p>

      <div className="grid md:grid-cols-3 gap-6">

            <Link href="/admin/decorations">
              <button
                className="
                  w-full
                  bg-[#D4AF37]
                  text-white
                  py-4
                  rounded-2xl
                  font-medium
                  text-lg
                  hover:opacity-90
                  transition
                "
              >
                + Add Decoration
              </button>
            </Link>

            <Link href="/admin/dj-setups">
              <button
                className="
                  w-full
                  bg-white
                  border
                  border-[#D4AF37]
                  text-[#D4AF37]
                  py-4
                  rounded-2xl
                  font-medium
                  text-lg
                  hover:bg-[#D4AF37]
                  hover:text-white
                  transition
                "
              >
                + Add DJ Setup
              </button>
            </Link>

            <Link href="/admin/categories">
  <button
    className="
      w-full
      bg-white
      border
      border-[#D4AF37]
      text-[#D4AF37]
      py-4
      rounded-2xl
      font-medium
      text-lg
      hover:bg-[#D4AF37]
      hover:text-white
      transition
    "
  >
    + Add Category
  </button>
</Link>

          </div>

        </div>

      </section>

    </main>
  );
}