import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.college.createMany({
    data: [
      {
        name: "IIT Madras",
        location: "Chennai",
        fees: 200000,
        rating: 4.8,
        overview: "Top engineering institute in India",
        courses: ["CSE", "ECE", "MECH"],
        avgPackage: 1800000,
        highestPackage: 13000000,
      },
      {
        name: "IIT Bombay",
        location: "Mumbai",
        fees: 220000,
        rating: 4.9,
        overview: "Premier IIT with excellent placements",
        courses: ["CSE", "Electrical", "Mechanical"],
        avgPackage: 2100000,
        highestPackage: 15000000,
      },
      {
        name: "IIT Delhi",
        location: "New Delhi",
        fees: 210000,
        rating: 4.8,
        overview: "Leading institute for technology and research",
        courses: ["CSE", "ECE", "Civil"],
        avgPackage: 2000000,
        highestPackage: 14000000,
      },
      {
        name: "NIT Trichy",
        location: "Trichy",
        fees: 150000,
        rating: 4.6,
        overview: "Top ranked NIT",
        courses: ["CSE", "ECE"],
        avgPackage: 1500000,
        highestPackage: 9000000,
      },
      {
        name: "NIT Surathkal",
        location: "Mangalore",
        fees: 145000,
        rating: 4.5,
        overview: "Strong placements and academics",
        courses: ["CSE", "IT", "ECE"],
        avgPackage: 1400000,
        highestPackage: 8500000,
      },
      {
        name: "NIT Warangal",
        location: "Warangal",
        fees: 140000,
        rating: 4.5,
        overview: "Highly reputed NIT",
        courses: ["CSE", "ECE", "Mechanical"],
        avgPackage: 1350000,
        highestPackage: 8200000,
      },
      {
        name: "VIT Vellore",
        location: "Vellore",
        fees: 250000,
        rating: 4.3,
        overview: "Popular private university",
        courses: ["CSE", "IT"],
        avgPackage: 900000,
        highestPackage: 6000000,
      },
      {
        name: "SRM University",
        location: "Chennai",
        fees: 280000,
        rating: 4.2,
        overview: "Private university with global collaborations",
        courses: ["CSE", "AI", "Cyber Security"],
        avgPackage: 800000,
        highestPackage: 5000000,
      },
      {
        name: "Amrita Vishwa Vidyapeetham",
        location: "Coimbatore",
        fees: 230000,
        rating: 4.4,
        overview: "NAAC A++ accredited university",
        courses: ["CSE", "ECE", "AI"],
        avgPackage: 850000,
        highestPackage: 5500000,
      },
      {
        name: "PSG College of Technology",
        location: "Coimbatore",
        fees: 120000,
        rating: 4.5,
        overview: "Top engineering college in Tamil Nadu",
        courses: ["CSE", "ECE", "Mechanical"],
        avgPackage: 1000000,
        highestPackage: 7000000,
      }
    ]
  });

  console.log("Colleges inserted successfully!");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });