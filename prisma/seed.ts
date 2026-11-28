
import "dotenv/config";
import { PrismaClient } from "../src/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL!,
  }),
});

// Get a date in the Nairobi timezone.
function getNairobiDate(offset: number) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());

  const getPart = (type: string) =>
    parts.find((part) => part.type === type)?.value ?? "";

  const today = new Date(
    Date.UTC(
      Number(getPart("year")),
      Number(getPart("month")) - 1,
      Number(getPart("day"))
    )
  );

  today.setUTCDate(today.getUTCDate() + offset);

  return today.toISOString().slice(0, 10);
}

// Find upcoming weekdays.
function getUpcomingWeekdays(count: number) {
  const dates: string[] = [];
  let offset = 1;

  while (dates.length < count) {
    const date = getNairobiDate(offset);
    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();

    if (weekday !== 0 && weekday !== 6) {
      dates.push(date);
    }

    offset++;
  }

  return dates;
}

function getPreviousWeekday() {
  let offset = -1;

  while (true) {
    const date = getNairobiDate(offset);
    const weekday = new Date(`${date}T12:00:00Z`).getUTCDay();

    if (weekday !== 0 && weekday !== 6) {
      return date;
    }

    offset--;
  }
}

function createNairobiTime(date: string, hour: number) {
  return new Date(
    `${date}T${String(hour).padStart(2, "0")}:00:00+03:00`
  );
}

async function main() {
  console.log("Starting healthcare database seeding...");

  // 1. Create departments.
  const departments = await Promise.all([
    prisma.department.upsert({
      where: { name: "General Medicine" },
      update: {},
      create: {
        name: "General Medicine",
        description: "General health consultations and treatment.",
      },
    }),

    prisma.department.upsert({
      where: { name: "Cardiology" },
      update: {},
      create: {
        name: "Cardiology",
        description: "Heart and cardiovascular healthcare.",
      },
    }),

    prisma.department.upsert({
      where: { name: "Pediatrics" },
      update: {},
      create: {
        name: "Pediatrics",
        description: "Healthcare services for children.",
      },
    }),
  ]);

  // 2. Create patients.
  const patients = await Promise.all([
    prisma.user.upsert({
      where: { email: "demo.patient@healthcare.test" },
      update: {
        fullName: "Demo Patient",
        role: "PATIENT",
        isActive: true,
      },
      create: {
        fullName: "Demo Patient",
        email: "demo.patient@healthcare.test",
        phone: "+254700000001",
        role: "PATIENT",
      },
    }),

    prisma.user.upsert({
      where: { email: "john.patient@healthcare.test" },
      update: {
        fullName: "John Kamau",
        role: "PATIENT",
        isActive: true,
      },
      create: {
        fullName: "John Kamau",
        email: "john.patient@healthcare.test",
        phone: "+254700000002",
        role: "PATIENT",
      },
    }),

    prisma.user.upsert({
      where: { email: "mary.patient@healthcare.test" },
      update: {
        fullName: "Mary Wanjiku",
        role: "PATIENT",
        isActive: true,
      },
      create: {
        fullName: "Mary Wanjiku",
        email: "mary.patient@healthcare.test",
        phone: "+254700000003",
        role: "PATIENT",
      },
    }),
  ]);

  // 3. Create administrator.
  const admin = await prisma.user.upsert({
    where: { email: "demo.admin@healthcare.test" },
    update: {
      fullName: "Demo Administrator",
      role: "ADMIN",
      isActive: true,
    },
    create: {
      fullName: "Demo Administrator",
      email: "demo.admin@healthcare.test",
      phone: "+254700000004",
      role: "ADMIN",
    },
  });

  // 4. Create doctor users.
  const doctorUsers = await Promise.all([
    prisma.user.upsert({
      where: { email: "doctor.general@healthcare.test" },
      update: {
        fullName: "Dr. James Mwangi",
        role: "DOCTOR",
        isActive: true,
      },
      create: {
        fullName: "Dr. James Mwangi",
        email: "doctor.general@healthcare.test",
        phone: "+254700000005",
        role: "DOCTOR",
      },
    }),

    prisma.user.upsert({
      where: { email: "doctor.heart@healthcare.test" },
      update: {
        fullName: "Dr. Grace Njeri",
        role: "DOCTOR",
        isActive: true,
      },
      create: {
        fullName: "Dr. Grace Njeri",
        email: "doctor.heart@healthcare.test",
        phone: "+254700000006",
        role: "DOCTOR",
      },
    }),

    prisma.user.upsert({
      where: { email: "doctor.child@healthcare.test" },
      update: {
        fullName: "Dr. Peter Otieno",
        role: "DOCTOR",
        isActive: true,
      },
      create: {
        fullName: "Dr. Peter Otieno",
        email: "doctor.child@healthcare.test",
        phone: "+254700000007",
        role: "DOCTOR",
      },
    }),
  ]);

  // 5. Create doctor profiles.
  const doctors = await Promise.all([
    prisma.doctor.upsert({
      where: { userId: doctorUsers[0].id },
      update: {
        departmentId: departments[0].id,
        consultationDurationMinutes: 30,
      },
      create: {
        userId: doctorUsers[0].id,
        departmentId: departments[0].id,
        licenseNumber: "DEMO-LIC-001",
        bio: "Experienced general medicine practitioner.",
        consultationDurationMinutes: 30,
      },
    }),

    prisma.doctor.upsert({
      where: { userId: doctorUsers[1].id },
      update: {
        departmentId: departments[1].id,
        consultationDurationMinutes: 30,
      },
      create: {
        userId: doctorUsers[1].id,
        departmentId: departments[1].id,
        licenseNumber: "DEMO-LIC-002",
        bio: "Specialist in cardiovascular health.",
        consultationDurationMinutes: 30,
      },
    }),

    prisma.doctor.upsert({
      where: { userId: doctorUsers[2].id },
      update: {
        departmentId: departments[2].id,
        consultationDurationMinutes: 30,
      },
      create: {
        userId: doctorUsers[2].id,
        departmentId: departments[2].id,
        licenseNumber: "DEMO-LIC-003",
        bio: "Specialist in children's healthcare.",
        consultationDurationMinutes: 30,
      },
    }),
  ]);

  // 6. Create weekday availability: Monday-Friday, 8 AM-5 PM.
  for (const doctor of doctors) {
    for (let dayOfWeek = 1; dayOfWeek <= 5; dayOfWeek++) {
      const existing = await prisma.availability.findFirst({
        where: {
          doctorId: doctor.id,
          dayOfWeek,
          startMinute: 480,
          endMinute: 1020,
        },
      });

      if (existing) {
        await prisma.availability.update({
          where: { id: existing.id },
          data: { isActive: true },
        });
      } else {
        await prisma.availability.create({
          data: {
            doctorId: doctor.id,
            dayOfWeek,
            startMinute: 480,
            endMinute: 1020,
            isActive: true,
          },
        });
      }
    }
  }

  // 7. Create sample appointments.
  const upcomingDays = getUpcomingWeekdays(3);
  const previousDay = getPreviousWeekday();

  const appointmentData = [
    {
      patientId: patients[0].id,
      doctorId: doctors[0].id,
      date: upcomingDays[0],
      hour: 9,
      status: "CONFIRMED" as const,
      reason: "[DEMO] General health check-up",
    },
    {
      patientId: patients[1].id,
      doctorId: doctors[1].id,
      date: upcomingDays[1],
      hour: 10,
      status: "PENDING" as const,
      reason: "[DEMO] Heart health consultation",
    },
    {
      patientId: patients[2].id,
      doctorId: doctors[2].id,
      date: upcomingDays[2],
      hour: 11,
      status: "PENDING" as const,
      reason: "[DEMO] Child health assessment",
    },
    {
      patientId: patients[0].id,
      doctorId: doctors[0].id,
      date: previousDay,
      hour: 14,
      status: "COMPLETED" as const,
      reason: "[DEMO] Previous routine consultation",
    },
  ];

  for (const item of appointmentData) {
    const startTime = createNairobiTime(item.date, item.hour);

    const endTime = new Date(
      startTime.getTime() + 30 * 60 * 1000
    );

    const existing = await prisma.appointment.findFirst({
      where: {
        patientId: item.patientId,
        doctorId: item.doctorId,
        reason: item.reason,
      },
    });

    if (existing) {
      await prisma.appointment.update({
        where: { id: existing.id },
        data: {
          startTime,
          endTime,
          status: item.status,
        },
      });
    } else {
      await prisma.appointment.create({
        data: {
          patientId: item.patientId,
          doctorId: item.doctorId,
          startTime,
          endTime,
          status: item.status,
          reason: item.reason,
        },
      });
    }
  }

  console.log("Healthcare database seeded successfully!");
  console.log("Patients:", patients.length);
  console.log("Doctors:", doctors.length);
  console.log("Administrator:", admin.email);
  console.log("Appointments:", appointmentData.length);
}

main()
  .catch((error) => {
    console.error("Database seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
