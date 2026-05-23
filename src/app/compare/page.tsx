import { prisma } from "@/lib/prisma";

export default async function ComparePage() {
  const colleges = await prisma.college.findMany({
    take: 3,
  });

  return (
    <main className="max-w-7xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-6">
        Compare Colleges
      </h1>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border p-3">Field</th>

              {colleges.map((college) => (
                <th
                  key={college.id}
                  className="border p-3"
                >
                  {college.name}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            <tr>
              <td className="border p-3 font-semibold">
                Location
              </td>

              {colleges.map((college) => (
                <td
                  key={college.id}
                  className="border p-3"
                >
                  {college.location}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}
