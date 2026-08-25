import React from 'react';
import { accountsData } from '../data/mockData';
import { CreditCard, Landmark, PiggyBank, TrendingUp } from 'lucide-react';

export default function Accounts() {
  const getIconForType = (type: string) => {
    switch (type) {
      case 'Checking': return <Landmark className="h-6 w-6 text-blue-400" />;
      case 'Savings': return <PiggyBank className="h-6 w-6 text-green-400" />;
      case 'Credit Card': return <CreditCard className="h-6 w-6 text-red-400" />;
      case 'Investment': return <TrendingUp className="h-6 w-6 text-purple-400" />;
      default: return <Landmark className="h-6 w-6 text-gray-400" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">Accounts</h1>
        <button className="bg-gradient-btn text-white px-4 py-2 rounded-lg font-medium transition-all">
          Add Account
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {accountsData.map((account) => (
          <div key={account.id} className="card-glow p-6 rounded-xl flex items-center justify-between hover:-translate-y-1 transition-transform cursor-pointer">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-[#2a1b38] rounded-lg">
                {getIconForType(account.type)}
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{account.name}</h3>
                <p className="text-sm text-gray-400">{account.type}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-xl font-bold ${account.balance < 0 ? 'text-red-400' : 'text-white'}`}>
                ${Math.abs(account.balance).toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </p>
              {account.balance < 0 && <p className="text-xs text-gray-400">Owed</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
