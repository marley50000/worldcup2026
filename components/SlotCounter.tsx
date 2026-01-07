
import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { TOTAL_SLOTS } from '../constants';

const SlotCounter: React.FC = () => {
  const [remaining, setRemaining] = useState(184); // Simulated starting number

  useEffect(() => {
    const interval = setInterval(() => {
      // Much slower decrement for larger pool: 5% chance every 20s
      setRemaining(prev => Math.max(14, prev - (Math.random() > 0.95 ? 1 : 0)));
    }, 20000);
    return () => clearInterval(interval);
  }, []);

  const data = [
    { name: 'Taken', value: TOTAL_SLOTS - remaining },
    { name: 'Available', value: remaining },
  ];

  const COLORS = ['rgba(34, 197, 94, 0.1)', '#22c55e'];

  return (
    <div className="flex flex-col items-center justify-center p-8 glass-morphism rounded-3xl border-green-500/30">
      <div className="relative h-48 w-48">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              startAngle={90}
              endAngle={450}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-4xl font-bold font-space text-white drop-shadow-[0_0_10px_#22c55e]">{remaining}</span>
          <span className="text-[10px] text-green-500 uppercase tracking-widest font-black">Open</span>
        </div>
      </div>
      <p className="mt-4 text-[10px] text-center text-zinc-500 uppercase font-black tracking-[0.3em]">
        VIP Allocation Pool
      </p>
      <div className="mt-2 text-[10px] text-zinc-400 font-bold flex items-center gap-2">
        <i className="fas fa-signal text-green-500 animate-pulse"></i> 
        NETWORK ACTIVE
      </div>
    </div>
  );
};

export default SlotCounter;
