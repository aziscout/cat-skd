import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { getAllQuestions } from '../src/lib/questionsData';

const prisma = new PrismaClient();

async function main() {
  console.log('--- SEEDING DATABASE CPNS SIMULASI ---');

  // Buat default user demo
  const passwordHash = await bcrypt.hash('cpns2026', 10);
  const user = await prisma.user.upsert({
    where: { email: 'peserta@cpns.id' },
    update: {},
    create: {
      name: 'Peserta Sukses CPNS',
      email: 'peserta@cpns.id',
      passwordHash: passwordHash,
    },
  });
  console.log('User demo created:', user.email, '(password: cpns2026)');

  // Buat Paket Soal Resmi CAT BKN
  let examPackage = await prisma.examPackage.findFirst({
    where: { title: 'Simulasi Resmi CAT CPNS SKD 2026 (110 Soal)' }
  });

  if (!examPackage) {
    examPackage = await prisma.examPackage.create({
      data: {
        title: 'Simulasi Resmi CAT CPNS SKD 2026 (110 Soal)',
        description: 'Standar resmi BKN SKD: 30 Soal TWK (Passing Grade 65), 35 Soal TIU (Passing Grade 80), 45 Soal TKP (Passing Grade 166). Waktu pengerjaan 100 menit.',
        duration: 100,
      }
    });
  }

  console.log('Exam Package:', examPackage.title);

  // Masukkan 110 Soal
  const questions = getAllQuestions();
  console.log(`Menyimpan ${questions.length} soal ke database...`);

  for (const q of questions) {
    await prisma.question.upsert({
      where: {
        packageId_number: {
          packageId: examPackage.id,
          number: q.number,
        }
      },
      update: {
        category: q.category,
        text: q.text,
        options: JSON.stringify(q.options),
        correctAnswer: q.correctAnswer || null,
        explanation: q.explanation,
      },
      create: {
        packageId: examPackage.id,
        number: q.number,
        category: q.category,
        text: q.text,
        options: JSON.stringify(q.options),
        correctAnswer: q.correctAnswer || null,
        explanation: q.explanation,
      }
    });
  }

  console.log('--- SEEDING SELESAI DENGAN SUKSES! ---');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

