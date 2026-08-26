import React from 'react';
import { accountsData, transactionsData } from '../data/mockData';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDownRight, Wallet, Activity } from 'lucide-react';

export default function Dashboard() {
  // Calculate summary metrics
  const totalBalance = accountsData.reduce((acc, account) => acc + account.balance, 0);

  const totalIncome = transactionsData
    .filter(t => t.type === 'income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactionsData
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => acc + t.amount, 0);

  const recentTransactions = [...transactionsData]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Dashboard</h1>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-glow p-6 rounded-xl">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-gray-400">Total Net Worth</h3>
            <Wallet className="h-4 w-4 text-gray-400" />
          </div>
          <div className="text-3xl font-bold text-white">
            ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>

        <div className="card-glow p-6 rounded-xl">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-gray-400">Monthly Income</h3>
            <ArrowUpRight className="h-4 w-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400">
            +${totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>

        <div className="card-glow p-6 rounded-xl">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-gray-400">Monthly Expenses</h3>
            <ArrowDownRight className="h-4 w-4 text-red-400" />
          </div>
          <div className="text-3xl font-bold text-red-400">
            -${totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card-glow rounded-xl overflow-hidden mt-8">
        <div className="p-6 border-b border-[#3c2a4f] flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-[#f94caf]" />
            <h2 className="text-xl font-bold text-white">Recent Transactions</h2>
          </div>
          <Link to="/transactions" className="text-sm text-[#f94caf] hover:text-white transition-colors">
            View All
          </Link>
        </div>
        <div className="divide-y divide-[#3c2a4f]">
          {recentTransactions.map((tx) => (
            <div key={tx.id} className="p-4 flex justify-between items-center hover:bg-[#2a1b38] transition-colors">
              <div>
                <p className="font-medium text-white">{tx.description}</p>
                <div className="flex space-x-2 text-xs text-gray-400 mt-1">
                  <span>{tx.date}</span>
                  <span>•</span>
                  <span>{tx.category}</span>
                </div>
              </div>
              <div className={`font-semibold ${tx.type === 'income' ? 'text-green-400' : 'text-white'}`}>
                {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
