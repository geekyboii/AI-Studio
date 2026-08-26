import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDownRight, Wallet, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Dummy graph data
const graphData = [
  { name: 'Mon', income: 400, expense: 240 },
  { name: 'Tue', income: 300, expense: 139 },
  { name: 'Wed', income: 200, expense: 980 },
  { name: 'Thu', income: 278, expense: 390 },
  { name: 'Fri', income: 189, expense: 480 },
  { name: 'Sat', income: 239, expense: 380 },
  { name: 'Sun', income: 349, expense: 430 },
];

export default function Dashboard() {
  const [summary, setSummary] = useState({ totalBalance: 0, totalIncome: 0, totalExpenses: 0 });
  const [recentTransactions, setRecentTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summaryRes, txRes] = await Promise.all([
          fetch('http://localhost:3001/api/summary'),
          fetch('http://localhost:3001/api/transactions')
        ]);
        const summaryData = await summaryRes.json();
        const txData = await txRes.json();

        setSummary(summaryData);
        setRecentTransactions(txData.slice(0, 5));
      } catch (error) {
        console.error("Failed to fetch data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return <div className="text-white text-center py-10">Loading...</div>;
  }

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
            ${summary.totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>

        <div className="card-glow p-6 rounded-xl">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-gray-400">Monthly Income</h3>
            <ArrowUpRight className="h-4 w-4 text-green-400" />
          </div>
          <div className="text-3xl font-bold text-green-400">
            +${summary.totalIncome.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>

        <div className="card-glow p-6 rounded-xl">
          <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-gray-400">Monthly Expenses</h3>
            <ArrowDownRight className="h-4 w-4 text-red-400" />
          </div>
          <div className="text-3xl font-bold text-red-400">
            -${summary.totalExpenses.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      {/* Chart Section */}
      <div className="card-glow rounded-xl p-6 mt-8">
        <h2 className="text-xl font-bold text-white mb-6">Cash Flow Overview</h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={graphData}
              margin={{
                top: 10,
                right: 30,
                left: 0,
                bottom: 0,
              }}
            >
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4ade80" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f87171" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#f87171" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#e2e8f0' }}
                itemStyle={{ color: '#e2e8f0' }}
              />
              <Area type="monotone" dataKey="income" stroke="#4ade80" fillOpacity={1} fill="url(#colorIncome)" />
              <Area type="monotone" dataKey="expense" stroke="#f87171" fillOpacity={1} fill="url(#colorExpense)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="card-glow rounded-xl overflow-hidden mt-8">
        <div className="p-6 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-blue-400" />
            <h2 className="text-xl font-bold text-white">Recent Transactions</h2>
          </div>
          <Link to="/transactions" className="text-sm text-blue-400 hover:text-white transition-colors">
            View All
          </Link>
        </div>
        <div className="divide-y divide-slate-700">
          {recentTransactions.map((tx) => (
            <div key={tx.id} className="p-4 flex justify-between items-center hover:bg-slate-700/50 transition-colors">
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
