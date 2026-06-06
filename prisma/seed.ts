import { config } from "dotenv";
config();

import { Pool, neonConfig } from "@neondatabase/serverless";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import ws from "ws";

neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL;
const pool = new Pool({ connectionString });
const adapter = new PrismaNeon(pool as any);
const prisma = new PrismaClient({ adapter });

async function main() {
  const hashedPassword = await bcrypt.hash("123456", 10);

  // Create Admin
  const adminUser = await prisma.user.create({
    data: {
      email: "admin@gmail.com",
      password: hashedPassword,
      name: "System Admin",
      role: Role.ADMIN,
      phone: "+1234567890",
      address: "Admin Office",
    },
  });

  await prisma.admin.create({
    data: {
      userId: adminUser.id,
    },
  });

  // Create Teacher
  const teacherUser = await prisma.user.create({
    data: {
      email: "teacher@gmail.com",
      password: hashedPassword,
      name: "John Smith",
      role: Role.TEACHER,
      phone: "+1234567891",
      address: "Teacher Residence",
    },
  });

  await prisma.teacher.create({
    data: {
      userId: teacherUser.id,
      qualification: "M.Ed Mathematics",
      experience: 5,
    },
  });

  // Create Parent
  const parentUser = await prisma.user.create({
    data: {
      email: "parent@gmail.com",
      password: hashedPassword,
      name: "Robert Brown",
      role: Role.PARENT,
      phone: "+1234567892",
      address: "Parent Home",
    },
  });

  const parent = await prisma.parent.create({
    data: {
      userId: parentUser.id,
      occupation: "Engineer",
      relation: "Father",
    },
  });

  // Create Class
  const class10A = await prisma.class.create({
    data: {
      name: "Class 10",
      section: "A",
    },
  });

  // Create Subjects
  const math = await prisma.subject.create({
    data: { name: "Mathematics", code: "MATH101" },
  });
  const physics = await prisma.subject.create({
    data: { name: "Physics", code: "PHY101" },
  });
  const english = await prisma.subject.create({
    data: { name: "English", code: "ENG101" },
  });

  // Assign subjects to class
  await prisma.classSubject.createMany({
    data: [
      { classId: class10A.id, subjectId: math.id },
      { classId: class10A.id, subjectId: physics.id },
      { classId: class10A.id, subjectId: english.id },
    ],
  });

  // Create Student
  const studentUser = await prisma.user.create({
    data: {
      email: "student@gmail.com",
      password: hashedPassword,
      name: "Alice Brown",
      role: Role.STUDENT,
      phone: "+1234567893",
      address: "Student Home",
    },
  });

  await prisma.student.create({
    data: {
      userId: studentUser.id,
      admissionNo: "STU2024001",
      dateOfBirth: new Date("2008-05-15"),
      gender: "FEMALE",
      classId: class10A.id,
      parentId: parent.id,
    },
  });

  // Create Settings
  await prisma.setting.createMany({
    data: [
      { key: "school_name", value: "ProSchool Academy" },
      { key: "school_address", value: "123 Education Street" },
      { key: "school_phone", value: "+1 234 567 8900" },
      { key: "school_email", value: "info@proschool.com" },
    ],
  });

  console.log("Seed data created successfully!");
  console.log("Admin: admin@gmail.com / 123456");
  console.log("Teacher: teacher@gmail.com / 123456");
  console.log("Student: student@gmail.com / 123456");
  console.log("Parent: parent@gmail.com / 123456");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
