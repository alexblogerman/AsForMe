import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white px-6 py-12 md:px-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        <div>
          <span className="font-clash text-xl font-bold text-pink-brand">
            AS FOR ME
          </span>
          <p className="mt-2 text-sm text-[#666]">
            Stop scrolling. Start talking.
          </p>
        </div>

        <nav className="flex flex-wrap justify-center gap-6 text-sm text-[#666]">
          <Link href="#" className="hover:text-pink-brand">
            About
          </Link>
          <Link href="#pricing" className="hover:text-pink-brand">
            Pricing
          </Link>
          <Link href="#" className="hover:text-pink-brand">
            Privacy
          </Link>
          <Link href="#" className="hover:text-pink-brand">
            Terms
          </Link>
          <Link href="#" className="hover:text-pink-brand">
            Contact
          </Link>
        </nav>

        <p className="text-xs text-[#999]">
          © {new Date().getFullYear()} AS FOR ME. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
