import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  const body = await request.json();

  const savedCollege =
    await prisma.savedCollege.create({
      data: {
        userId: body.userId,
        collegeId: body.collegeId,
      },
    });

  return Response.json(savedCollege);
}