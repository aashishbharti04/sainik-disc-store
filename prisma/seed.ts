import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database…");

  // Demo account — username: admin, password: admin123
  const passwordHash = await bcrypt.hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { username: "admin" },
    update: {},
    create: {
      name: "Store Admin",
      username: "admin",
      passwordHash,
      role: "ADMIN",
    },
  });

  // Start from a clean catalog so re-seeding is deterministic.
  await prisma.order.deleteMany();
  await prisma.cd.deleteMany();
  await prisma.dvd.deleteMany();

  await prisma.cd.createMany({
    data: [
      {
        movieName: "Lagaan",
        genre: "INSPIRATION",
        language: "Hindi",
        yearOfRelease: 2001,
        createdById: admin.id,
      },
      {
        movieName: "Drishyam",
        genre: "ACTION",
        language: "Malayalam",
        yearOfRelease: 2013,
        createdById: admin.id,
      },
      {
        movieName: "3 Idiots",
        genre: "COMEDY",
        language: "Hindi",
        yearOfRelease: 2009,
        createdById: admin.id,
      },
      {
        movieName: "Tumbbad",
        genre: "HORROR",
        language: "Hindi",
        yearOfRelease: 2018,
        createdById: admin.id,
      },
      {
        movieName: "Hey Ram",
        genre: "SENTIMENTAL",
        language: "Tamil",
        yearOfRelease: 2000,
        createdById: admin.id,
      },
      {
        movieName: "Vikram",
        genre: "ACTION",
        language: "Tamil",
        yearOfRelease: 2022,
        createdById: admin.id,
      },
    ],
  });

  await prisma.dvd.createMany({
    data: [
      {
        model: "SVD-100",
        company: "Sony",
        version: 2,
        price: 4999,
        createdById: admin.id,
      },
      {
        model: "LG-DV9",
        company: "LG",
        version: 3,
        price: 7499,
        createdById: admin.id,
      },
      {
        model: "PHX-Blu",
        company: "Philips",
        version: 1,
        price: 12999,
        createdById: admin.id,
      },
      {
        model: "SAM-4K",
        company: "Samsung",
        version: 4,
        price: 15999,
        createdById: admin.id,
      },
    ],
  });

  await prisma.order.createMany({
    data: [
      {
        customerName: "Riya Sharma",
        age: 24,
        mobileNumber: "9876543210",
        productType: "CD",
        rating: 5,
        status: "DELIVERED",
        placedById: admin.id,
      },
      {
        customerName: "Arjun Mehta",
        age: 31,
        mobileNumber: "9123456780",
        productType: "DVD",
        rating: 4,
        status: "SHIPPED",
        placedById: admin.id,
      },
      {
        customerName: "Kavya Nair",
        age: 19,
        mobileNumber: "9988776655",
        productType: "CD",
        status: "PENDING",
      },
    ],
  });

  const [users, cds, dvds, orders] = await Promise.all([
    prisma.user.count(),
    prisma.cd.count(),
    prisma.dvd.count(),
    prisma.order.count(),
  ]);

  console.log(
    `✅ Seeded ${users} user(s), ${cds} CD(s), ${dvds} DVD(s), ${orders} order(s).`,
  );
  console.log("   Demo login → username: admin  password: admin123");
}

main()
  .catch((error) => {
    console.error("❌ Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
