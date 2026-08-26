import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.transaction.deleteMany();
  await prisma.account.deleteMany();

  // Create accounts
  const checking = await prisma.account.create({
    data: {
      name: 'Chase Checking',
      type: 'Checking',
      balance: 4250.75,
    },
  });

  const savings = await prisma.account.create({
    data: {
      name: 'Ally High Yield Savings',
      type: 'Savings',
      balance: 15400.0,
    },
  });

  const creditCard = await prisma.account.create({
    data: {
      name: 'Amex Gold',
      type: 'Credit Card',
      balance: -1250.25,
    },
  });

  const investment = await prisma.account.create({
    data: {
      name: 'Fidelity Brokerage',
      type: 'Investment',
      balance: 45200.5,
    },
  });

  // Create transactions
  await prisma.transaction.createMany({
    data: [
      {
        accountId: checking.id,
        date: '2023-10-25',
        amount: 3200.0,
        category: 'Income',
        description: 'Tech Corp Salary',
        type: 'income',
      },
      {
        accountId: checking.id,
        date: '2023-10-26',
        amount: 1500.0,
        category: 'Housing',
        description: 'November Rent',
        type: 'expense',
      },
      {
        accountId: creditCard.id,
        date: '2023-10-27',
        amount: 85.5,
        category: 'Food',
        description: 'Whole Foods Market',
        type: 'expense',
      },
      {
        accountId: creditCard.id,
        date: '2023-10-28',
        amount: 45.0,
        category: 'Transportation',
        description: 'Uber Ride',
        type: 'expense',
      },
      {
        accountId: checking.id,
        date: '2023-10-29',
        amount: 120.0,
        category: 'Utilities',
        description: 'Electric Bill',
        type: 'expense',
      },
      {
        accountId: creditCard.id,
        date: '2023-10-30',
        amount: 15.99,
        category: 'Entertainment',
        description: 'Netflix Subscription',
        type: 'expense',
      },
      {
        accountId: creditCard.id,
        date: '2023-10-31',
        amount: 65.2,
        category: 'Shopping',
        description: 'Amazon Purchase',
        type: 'expense',
      },
      {
        accountId: checking.id,
        date: '2023-11-01',
        amount: 250.0,
        category: 'Other',
        description: 'Transfer to Savings',
        type: 'expense',
      },
    ],
  });

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
