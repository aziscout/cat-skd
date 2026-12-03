import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { getAllQuestions } from '../src/lib/questionsData';

const prisma = new PrismaClient();

async function main() {
  console.log('--- SEEDING DATABASE CPNS SIMULASI ---');

  // Buat 4 akun demo siap pakai: Ajiz, Ridwan, Diga, Nabil (password: cpns2026)
  const passwordHash = await bcrypt.hash('cpns2026', 10);
  const demoAccounts = [
    { name: 'Ajiz', email: 'ajiz@cpns.id' },
    { name: 'Ridwan', email: 'ridwan@cpns.id' },
    { name: 'Diga', email: 'diga@cpns.id' },
    { name: 'Nabil', email: 'nabil@cpns.id' },
  ];

  for (const acc of demoAccounts) {
    await prisma.user.upsert({
      where: { email: acc.email },
      update: { name: acc.name },
      create: {
        name: acc.name,
        email: acc.email,
        passwordHash,
      },
    });
    console.log(`Akun demo siap: ${acc.name} -> ${acc.email} (password: cpns2026)`);
  }

  // Buat atau perbarui Paket Soal Resmi CAT BKN TA 2026
  const packageDescription =
    'Standar resmi KepmenPANRB No. 674 Tahun 2026 & PermenPANRB No. 18 Tahun 2026: 30 Soal TWK (PG 65), 35 Soal TIU termasuk Penalaran Induktif & Figural Matriks (PG 80), 45 Soal TKP (PG 166). Durasi 100 menit.';

  let examPackage = await prisma.examPackage.findFirst({
    where: { title: 'Simulasi Resmi CAT CPNS SKD 2026 (110 Soal)' }
  });

  if (!examPackage) {
    examPackage = await prisma.examPackage.create({
      data: {
        title: 'Simulasi Resmi CAT CPNS SKD 2026 (110 Soal)',
        description: packageDescription,
        duration: 100,
      }
    });
  } else {
    examPackage = await prisma.examPackage.update({
      where: { id: examPackage.id },
      data: {
        description: packageDescription,
        duration: 100,
      },
    });
  }

  console.log('Exam Package:', examPackage.title);

  // Masukkan / perbarui 110 Soal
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
        subCategory: q.subCategory,
        text: q.text,
        figureData: q.figureData ? JSON.stringify(q.figureData) : null,
        options: JSON.stringify(q.options),
        correctAnswer: q.correctAnswer || null,
        explanation: q.explanation,
      },
      create: {
        packageId: examPackage.id,
        number: q.number,
        category: q.category,
        subCategory: q.subCategory,
        text: q.text,
        figureData: q.figureData ? JSON.stringify(q.figureData) : null,
        options: JSON.stringify(q.options),
        correctAnswer: q.correctAnswer || null,
        explanation: q.explanation,
      }
    });
  }

  console.log('--- SEEDING 110 SOAL SELESAI ---');

  // Default leaderboard bersih untuk 4 akun utama & pendaftar baru.
  // Set SEED_DEMO_LEADERBOARD=true jika ingin menambahkan 10 peserta dummy tambahan.
  if (process.env.SEED_DEMO_LEADERBOARD !== 'true') {
    console.log('Leaderboard siap bersih untuk Ajiz, Ridwan, Diga, Nabil & peserta terdaftar.');
    console.log('--- SEEDING SELESAI DENGAN SUKSES! ---');
    return;
  }

  // Seed 10 peserta simulasi leaderboard (idempoten, termasuk kasus nilai seri untuk uji tie-breaker TKP -> TIU -> TWK)
  const demoLeaderboardData = [
    {
      name: 'Nadia Kusuma Putri',
      email: 'nadia.kusuma@demo.cpns.id',
      scoreTWK: 120,
      scoreTIU: 155,
      scoreTKP: 204,
      durationMin: 84,
      daysAgo: 2,
    },
    {
      name: 'Rizky Pratama Wijaya',
      email: 'rizky.pratama@demo.cpns.id',
      scoreTWK: 115,
      scoreTIU: 150,
      scoreTKP: 199,
      durationMin: 89,
      daysAgo: 3,
    },
    // Kasus seri Total = 450 (Tie-breaker TKP: 200 vs 195 -> Dimas unggul atas Aulia)
    {
      name: 'Dimas Arya Saputra',
      email: 'dimas.arya@demo.cpns.id',
      scoreTWK: 110,
      scoreTIU: 140,
      scoreTKP: 200,
      durationMin: 91,
      daysAgo: 1,
    },
    {
      name: 'Aulia Rahmawati',
      email: 'aulia.rahmawati@demo.cpns.id',
      scoreTWK: 110,
      scoreTIU: 145,
      scoreTKP: 195,
      durationMin: 86,
      daysAgo: 2,
    },
    // Kasus seri Total = 425 & TKP sama = 190 (Tie-breaker TIU: 135 vs 130 -> Fajar unggul atas Sinta)
    {
      name: 'Fajar Nugroho',
      email: 'fajar.nugroho@demo.cpns.id',
      scoreTWK: 100,
      scoreTIU: 135,
      scoreTKP: 190,
      durationMin: 93,
      daysAgo: 4,
    },
    {
      name: 'Sinta Dewi Lestari',
      email: 'sinta.dewi@demo.cpns.id',
      scoreTWK: 105,
      scoreTIU: 130,
      scoreTKP: 190,
      durationMin: 90,
      daysAgo: 5,
    },
    {
      name: 'Bagas Mahendra',
      email: 'bagas.mahendra@demo.cpns.id',
      scoreTWK: 95,
      scoreTIU: 125,
      scoreTKP: 186,
      durationMin: 95,
      daysAgo: 3,
    },
    {
      name: 'Putri Anggraini',
      email: 'putri.anggraini@demo.cpns.id',
      scoreTWK: 85,
      scoreTIU: 115,
      scoreTKP: 179,
      durationMin: 97,
      daysAgo: 6,
    },
    // Tidak memenuhi PG (TIU < 80 meski total tinggi)
    {
      name: 'Hendra Gunawan',
      email: 'hendra.gunawan@demo.cpns.id',
      scoreTWK: 115,
      scoreTIU: 75,
      scoreTKP: 198,
      durationMin: 96,
      daysAgo: 2,
    },
    // Tidak memenuhi PG (TWK < 65)
    {
      name: 'Rani Oktaviani',
      email: 'rani.oktaviani@demo.cpns.id',
      scoreTWK: 60,
      scoreTIU: 110,
      scoreTKP: 182,
      durationMin: 98,
      daysAgo: 4,
    },
  ];

  const demoPassHash = await bcrypt.hash('demo2026', 10);
  let seededAttempts = 0;

  for (const item of demoLeaderboardData) {
    const demoUser = await prisma.user.upsert({
      where: { email: item.email },
      update: { name: item.name },
      create: {
        name: item.name,
        email: item.email,
        passwordHash: demoPassHash,
      },
    });

    const existingAttempt = await prisma.examAttempt.findFirst({
      where: {
        userId: demoUser.id,
        packageId: examPackage.id,
        status: 'COMPLETED',
      },
    });

    if (!existingAttempt) {
      const totalScore = item.scoreTWK + item.scoreTIU + item.scoreTKP;
      const passedTWK = item.scoreTWK >= 65;
      const passedTIU = item.scoreTIU >= 80;
      const passedTKP = item.scoreTKP >= 166;
      const isPassed = passedTWK && passedTIU && passedTKP;

      const finishedAt = new Date(Date.now() - item.daysAgo * 24 * 60 * 60 * 1000);
      const startedAt = new Date(finishedAt.getTime() - item.durationMin * 60 * 1000);

      await prisma.examAttempt.create({
        data: {
          userId: demoUser.id,
          packageId: examPackage.id,
          startedAt,
          finishedAt,
          scoreTWK: item.scoreTWK,
          scoreTIU: item.scoreTIU,
          scoreTKP: item.scoreTKP,
          totalScore,
          correctTWK: Math.floor(item.scoreTWK / 5),
          wrongTWK: 30 - Math.floor(item.scoreTWK / 5),
          correctTIU: Math.floor(item.scoreTIU / 5),
          wrongTIU: 35 - Math.floor(item.scoreTIU / 5),
          passedTWK,
          passedTIU,
          passedTKP,
          isPassed,
          status: 'COMPLETED',
        },
      });
      seededAttempts++;
    }
  }

  console.log(`Leaderboard demo users ready (${seededAttempts} attempt baru ditambahkan).`);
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

