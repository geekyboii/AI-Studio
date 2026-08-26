import express from 'express';
import cors from 'cors';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
const port = 3001; // backend port

app.use(cors());
app.use(express.json());

// Accounts Endpoints
app.get('/api/accounts', async (req, res) => {
  try {
    const accounts = await prisma.account.findMany({
      orderBy: { createdAt: 'asc' },
    });
    res.json(accounts);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch accounts' });
  }
});

// Transactions Endpoints
app.get('/api/transactions', async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      include: {
        account: {
          select: { name: true }
        }
      },
      orderBy: { date: 'desc' },
    });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch transactions' });
  }
});

app.post('/api/transactions', async (req, res) => {
  try {
    const { accountId, date, amount, category, description, type } = req.body;

    // Start a transaction to update both the transaction and account balance
    const result = await prisma.$transaction(async (tx) => {
      const transaction = await tx.transaction.create({
        data: {
          accountId,
          date,
          amount: parseFloat(amount),
          category,
          description,
          type,
        },
      });

      // Update account balance
      const account = await tx.account.findUnique({ where: { id: accountId } });
      if (account) {
        const balanceChange = type === 'income' ? parseFloat(amount) : -parseFloat(amount);
        await tx.account.update({
          where: { id: accountId },
          data: { balance: account.balance + balanceChange },
        });
      }

      return transaction;
    });

    res.json(result);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to create transaction' });
  }
});


// Dashboard Summary Endpoint
app.get('/api/summary', async (req, res) => {
    try {
      const accounts = await prisma.account.findMany();
      const transactions = await prisma.transaction.findMany();

      const totalBalance = accounts.reduce((acc, account) => acc + account.balance, 0);

      const totalIncome = transactions
        .filter(t => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);

      const totalExpenses = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

      res.json({
        totalBalance,
        totalIncome,
        totalExpenses
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch summary' });
    }
  });

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});
