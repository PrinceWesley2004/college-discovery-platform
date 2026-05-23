import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function CollegePage({
  params,
}: Props) {
  const { id } = await params;

  const college = await prisma.college.findUnique({
    where: { id },
  });

  if (!college) {
    notFound();
  }

  return (
    <main className="max-w-5xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        {college.name}
      </h1>

      <div className="border rounded-xl p-6 shadow">
        <p className="mb-2">
          📍 Location: {college.location}
        </p>

        <p className="mb-2">
          💰 Fees: ₹{college.fees.toLocaleString()}
        </p>

        <p className="mb-2">
          ⭐ Rating: {college.rating}
        </p>

        <p className="mb-2">
          📈 Average Package:
          ₹{college.avgPackage.toLocaleString()}
        </p>

        <p className="mb-4">
          🚀 Highest Package:
          ₹{college.highestPackage.toLocaleString()}
        </p>

        <h2 className="text-2xl font-semibold mb-2">
          Overview
        </h2>

        <p className="mb-6">
          {college.overview}
        </p>

        <h2 className="text-2xl font-semibold mb-2">
          Courses
        </h2>

        <ul className="list-disc ml-6">
          {college.courses.map((course) => (
            <li key={course}>
              {course}
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}