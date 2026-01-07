
import React from 'react';
import { FeeInfo } from '../types';

interface FeeCardProps {
  fee: FeeInfo;
  isHighlight?: boolean;
}

const FeeCard: React.FC<FeeCardProps> = ({ fee, isHighlight }) => {
  return (
    <div className={`p-6 rounded-2xl transition-all duration-300 ${isHighlight ? 'glass-morphism border-sky-400/50 scale-105 shadow-xl shadow-sky-500/10' : 'bg-slate-900/40 border border-slate-800'}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-100">{fee.label}</h3>
        {isHighlight && (
          <span className="bg-sky-500/20 text-sky-400 text-[10px] px-2 py-1 rounded-full border border-sky-500/30 uppercase font-bold tracking-tighter">
            Most Important
          </span>
        )}
      </div>
      <div className="flex items-baseline gap-1">
        <span className="text-sm font-medium text-slate-400 uppercase tracking-wide">{fee.currency}</span>
        <span className="text-4xl font-black font-space text-white">{fee.amount}</span>
      </div>
      <p className="mt-4 text-xs text-slate-400 leading-relaxed italic">
        {fee.note}
      </p>
      {isHighlight && (
        <div className="mt-4 p-3 rounded-lg bg-green-500/10 border border-green-500/20 flex items-start gap-2">
          <i className="fas fa-shield-check text-green-400 mt-0.5"></i>
          <p className="text-[10px] text-green-400 uppercase font-bold">Safe-Pay: Settle balance only when visa is approved</p>
        </div>
      )}
    </div>
  );
};

export default FeeCard;
