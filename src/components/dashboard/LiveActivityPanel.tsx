import { useEffect, useState } from 'react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import { Card, CardHeader, SectionTitle } from '../ui';
import { Users, Server, Activity } from 'lucide-react';
import { motion } from 'motion/react';

const generateData = () => Array.from({ length: 20 }, (_, i) => ({
  time: i,
  value: Math.floor(Math.random() * 50) + 50
}));

export function LiveActivityPanel() {
  const [data, setData] = useState(generateData());
  const [stats, setStats] = useState({ 
    users: Math.floor(Math.random() * 101) + 100, 
    servers: Math.floor(Math.random() * 101) + 100, 
    predictions: Math.floor(Math.random() * 101) + 100 
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setData(prev => {
        const newData = [...prev.slice(1), { time: prev[prev.length - 1].time + 1, value: Math.floor(Math.random() * 50) + 50 }];
        return newData;
      });
      setStats(prev => ({
        users: Math.max(100, Math.min(200, prev.users + Math.floor(Math.random() * 11) - 5)), 
        servers: Math.max(100, Math.min(200, prev.servers + Math.floor(Math.random() * 5) - 2)),
        predictions: Math.max(100, Math.min(200, prev.predictions + Math.floor(Math.random() * 11) - 5)),
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Card>
      <CardHeader title="Settings" />
      <div className="p-4">
        <SectionTitle title="Live Server Activity" />
        
        <div className="bg-[#1a0b0b] rounded-xl overflow-hidden relative">
          <div className="p-4 pb-0 grid grid-cols-3 gap-2 relative z-10">
            <div className="text-center text-white">
              <Users className="w-5 h-5 mx-auto mb-1 text-red-500" />
              <motion.div 
                key={stats.users}
                initial={{ opacity: 0.5, y: -2 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xl font-bold"
              >
                {stats.users.toLocaleString()}
              </motion.div>
              <div className="text-[10px] text-gray-400 uppercase">Online Users</div>
            </div>
            <div className="text-center text-white">
              <Server className="w-5 h-5 mx-auto mb-1 text-red-500" />
              <div className="text-xl font-bold">{stats.servers}</div>
              <div className="text-[10px] text-gray-400 uppercase">Active Servers</div>
            </div>
            <div className="text-center text-white">
              <Activity className="w-5 h-5 mx-auto mb-1 text-red-500" />
              <motion.div 
                key={stats.predictions}
                initial={{ opacity: 0.5, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-xl font-bold"
              >
                {stats.predictions}
              </motion.div>
              <div className="text-[10px] text-gray-400 uppercase">Predictions Today</div>
            </div>
          </div>
          
          <div className="h-48 w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <Area 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorValue)" 
                  isAnimationActive={false} // Disable recharts animation to use custom or just instant updates
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </Card>
  );
}
