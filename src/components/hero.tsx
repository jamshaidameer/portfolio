import Link from "next/link";
import { Info, Wrench, Mail } from "lucide-react"; // Icons yahan import karen

export default function Hero() {
  return (
    <section className="text-center py-20">
      <img
        src="/me.jpg"
        alt="My Photo"
        width={150}
        height={150}
        className= "rounded-full mx-auto shadow-lg object-cover"
      />
      <h1 className="text-4xl font-bold mt-6">Jamshaid Ameer</h1>
      <p className="text-lg text-gray-600 mt-2">
        Full Stack Developer | Next.js & TypeScript Expert
      </p>

      {/* Buttons with Icons */}
      <div className="mt-8 flex justify-center gap-4 flex-wrap">
        <Link
          href="/about"
          className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
        >
          <Info size={18} /> About
        </Link>

        <Link
          href="/services"
          className="flex items-center gap-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
        >
          <Wrench size={18} /> Services
        </Link>

        <Link
          href="/contact"
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          <Mail size={18} /> Contact
        </Link>
      </div>
    </section>
  );
}
