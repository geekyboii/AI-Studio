import React, { useState } from 'react';
import { transactionsData, accountsData } from '../data/mockData';
import { Search, Filter, Plus } from 'lucide-react';

export default function Transactions() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTransactions = transactionsData
    .filter((tx) =>
      tx.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.category.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const getAccountName = (accountId: string) => {
    return accountsData.find(a => a.id === accountId)?.name || 'Unknown Account';
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-white">Transactions</h1>
        <button className="bg-gradient-btn text-white px-4 py-2 rounded-lg font-medium transition-all flex items-center justify-center space-x-2 w-full sm:w-auto">
          <Plus className="h-4 w-4" />
          <span>New Transaction</span>
        </button>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#241631] border border-[#3c2a4f] rounded-lg pl-10 pr-4 py-2 text-white placeholder-gray-400 focus:outline-none focus:border-[#f94caf] transition-colors"
          />
        </div>
        <button className="flex items-center justify-center space-x-2 bg-[#241631] border border-[#3c2a4f] px-4 py-2 rounded-lg text-gray-300 hover:text-white hover:border-gray-400 transition-colors">
          <Filter className="h-4 w-4" />
          <span>Filter</span>
        </button>
      </div>

      {/* Transactions List */}
      <div className="card-glow rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#1a0f24] border-b border-[#3c2a4f] text-gray-400 text-sm">
                <th className="p-4 font-medium">Date</th>
                <th className="p-4 font-medium">Description</th>
                <th className="p-4 font-medium">Category</th>
                <th className="p-4 font-medium">Account</th>
                <th className="p-4 font-medium text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#3c2a4f]">
              {filteredTransactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-[#2a1b38] transition-colors group">
                  <td className="p-4 whitespace-nowrap text-sm text-gray-300">
                    {tx.date}
                  </td>
                  <td className="p-4 text-white font-medium">
                    {tx.description}
                  </td>
                  <td className="p-4">
                    <span className="px-2.5 py-1 bg-[#3c2a4f] text-xs rounded-full text-gray-300">
                      {tx.category}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-gray-400">
                    {getAccountName(tx.accountId)}
                  </td>
                  <td className={`p-4 text-right font-semibold whitespace-nowrap ${tx.type === 'income' ? 'text-green-400' : 'text-white'}`}>
                    {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                  </td>
                </tr>
              ))}

              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={5} className="p-8 text-center text-gray-400">
                    No transactions found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
