"use client";

import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useState } from "react";
import { LayoutDashboard, PenBox, Menu, X, Tag } from "lucide-react";

const Header = () => {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close mobile menu automatically whenever route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Gradient + glass (includes safe-area-inset-top for mobile WebView/PWA) */}
      <div className="relative bg-gradient-to-r from-indigo-500 to-violet-400 backdrop-blur-md pt-[env(safe-area-inset-top)] shadow-sm">
        <nav className="mx-auto flex h-16 sm:h-[70px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-12">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0">
            <Image
              src="/logo.png"
              alt="Wealth Logo"
              width={140}
              height={40}
              priority
              className="h-8 sm:h-9 w-auto object-contain"
            />
          </Link>

          {/* Desktop Menu (Before Login) */}
          <SignedOut>
            <ul className="hidden md:flex items-center gap-10 text-sm text-white font-medium">
              <li>
                <Link href="/" className="hover:text-white/80 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/feature" className="hover:text-white/80 transition-colors">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white/80 transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </SignedOut>

          {/* Right Section */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* BEFORE LOGIN */}
            <SignedOut>
              <SignInButton forceRedirectUrl="/dashboard">
                <button className="px-4 sm:px-5 py-1.5 sm:py-2 text-sm font-semibold rounded-full bg-white text-indigo-700 hover:bg-white/90 transition">
                  Login
                </button>
              </SignInButton>
            </SignedOut>

            {/* AFTER LOGIN */}
            <SignedIn>
              <Link
                href="/dashboard"
                prefetch={true}
                className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full border border-white/30
              bg-white/10 backdrop-blur-md text-white hover:bg-white/20 hover:border-white/50 hover:shadow-lg hover:shadow-white/10 transition-all duration-200"
              >
                <LayoutDashboard size={18} />
                Dashboard
              </Link>

              <Link
                href="/transaction/create"
                prefetch={true}
                className="hidden md:flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full bg-white text-indigo-700 hover:bg-white/90 transition"
              >
                <PenBox size={18} />
                Add Transaction
              </Link>

              <UserButton
                appearance={{
                  elements: {
                    avatarBox: "w-9 h-9 ring-2 ring-white/40 rounded-full",
                  },
                }}
              >
                <UserButton.MenuItems>
                  <UserButton.Link
                    label="Manage Categories"
                    href="/transaction/categories"
                    labelIcon={<Tag size={15} />}
                  />
                  <UserButton.Action label="manageAccount" />
                </UserButton.MenuItems>
              </UserButton>
            </SignedIn>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-label={open ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={open}
              className="md:hidden p-1.5 rounded-lg text-white hover:bg-white/10 transition-colors"
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU OVERLAY */}
        {open && (
          <div className="md:hidden absolute left-0 right-0 top-full z-50 bg-gradient-to-r from-indigo-600 to-violet-500 px-4 sm:px-6 pb-5 pt-2 shadow-xl border-t border-white/15">
            <SignedOut>
              <ul className="flex flex-col gap-3 text-white text-sm mt-2">
                <li>
                  <Link
                    href="/"
                    onClick={() => setOpen(false)}
                    className="block py-1.5 font-medium hover:text-white/80"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/feature"
                    onClick={() => setOpen(false)}
                    className="block py-1.5 font-medium hover:text-white/80"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    onClick={() => setOpen(false)}
                    className="block py-1.5 font-medium hover:text-white/80"
                  >
                    About
                  </Link>
                </li>
              </ul>

              <div className="mt-4 flex flex-col gap-3">
                <SignInButton forceRedirectUrl="/dashboard">
                  <button
                    onClick={() => setOpen(false)}
                    className="w-full py-2.5 rounded-full bg-white text-indigo-700 font-semibold text-sm shadow-sm"
                  >
                    Login
                  </button>
                </SignInButton>
              </div>
            </SignedOut>

            <SignedIn>
              <div className="mt-3 flex flex-col gap-2.5">
                <Link
                  href="/dashboard"
                  prefetch={true}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full text-white border border-white/30 bg-white/10 font-medium text-sm"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>

                <Link
                  href="/transaction/create"
                  prefetch={true}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-full bg-white text-indigo-700 font-semibold text-sm shadow-sm"
                >
                  <PenBox size={18} />
                  Add Transaction
                </Link>
              </div>
            </SignedIn>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
