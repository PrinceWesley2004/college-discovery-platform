import Link from "next/link";
import { prisma } from "@/lib/prisma";
import SearchBar from "@/components/SearchBar";

interface HomeProps {
  searchParams: Promise<{
    search?: string;
  }>;
}

export default async function Home({
  searchParams,
}: HomeProps) {
  const params = await searchParams;
  const search = params.search || "";

  const colleges = await prisma.college.findMany({
    where: {
      name: {
        contains: search,
        mode: "insensitive",
      },
    },
  });

  return (
    <main className="max-w-6xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        College Discovery Platform
      </h1>

      <SearchBar />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {colleges.map((college: typeof colleges[0]) => (
          <Link
            href={`/colleges/${college.id}`}
            key={college.id}
          >
            <div className="border rounded-xl p-5 shadow hover:shadow-lg transition cursor-pointer">
              <h2 className="text-2xl font-semibold mb-2">
                {college.name}
              </h2>

              <p>📍 {college.location}</p>
              <p>💰 Fees: ₹{college.fees.toLocaleString()}</p>
              <p>⭐ Rating: {college.rating}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}