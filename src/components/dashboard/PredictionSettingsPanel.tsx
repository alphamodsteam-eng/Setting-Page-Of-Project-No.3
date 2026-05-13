import { useState } from 'react';
import { Card, CardHeader, SectionTitle } from '../ui';
import { ShieldCheck, Activity, Cpu, Gem, Check } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion } from 'motion/react';

const modes = [
  { id: 'safe', label: 'SAFE MODE', icon: ShieldCheck, color: 'text-green-500' },
  { id: 'balanced', label: 'BALANCED AI', icon: Activity, color: 'text-blue-500' },
  { id: 'aggressive', label: 'AGGRESSIVE AI', icon: Cpu, color: 'text-red-500', active: true },
  { id: 'ultra', label: 'ULTRA PRO', icon: Gem, color: 'text-purple-500' },
];

const servers = [
  { id: 's1', name: 'S1 STANDARD', ping: '32ms', users: '12.5K' },
  { id: 's2', name: 'S2 FAST', ping: '28ms', users: '9.8K' },
  { id: 's3', name: 'S3 ADVANCED', ping: '25ms', users: '7.2K' },
  { id: 'pro', name: 'PRO MAX AI', ping: '18ms', users: '3.6K', isPro: true, active: true },
];

export function PredictionSettingsPanel() {
  const [activeMode, setActiveMode] = useState('aggressive');
  const [activeServer, setActiveServer] = useState('pro');

  return (
    <Card>
      <CardHeader title="Settings" />
      <div className="p-4 space-y-6">
        
        {/* Prediction Mode */}
        <div>
          <SectionTitle title="Prediction Mode" />
          <div className="grid grid-cols-4 gap-2">
            {modes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => setActiveMode(mode.id)}
                className={cn(
                  "flex flex-col items-center justify-center p-2 rounded-lg border-2 transition-all",
                  activeMode === mode.id 
                    ? "border-red-500 shadow-md transform scale-105" 
                    : "border-gray-100 hover:border-gray-200"
                )}
              >
                <mode.icon className={cn("w-6 h-6 mb-2", mode.color)} />
                <span className={cn(
                  "text-[9px] font-bold text-center leading-tight uppercase",
                  activeMode === mode.id ? "text-red-600" : "text-gray-600"
                )}>
                  {mode.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Accuracy Overview */}
        <div>
          <SectionTitle title="Accuracy Overview" />
          <div className="flex justify-around items-center">
            {/* Simple CSS Circular Progress Rings */}
            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16 flex items-center justify-center rounded-full border-4 border-green-500">
                <span className="font-bold text-lg">87%</span>
                <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                  <circle cx="32" cy="32" r="30" stroke="currentColor" strokeWidth="4" fill="transparent" className="text-green-500" strokeDasharray="188.5" strokeDashoffset="24.5" />
                </svg>
              </div>
              <span className="text-[10px] font-bold text-gray-500 uppercase mt-2 text-center leading-tight">Today<br/>Accuracy</span>
            </div>
            
            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16 flex items-center justify-center rounded-full border-4 border-green-500">
                <span className="font-bold text-lg">99%</span>
              </div>
              <span className="text-[10px] font-bold text-gray-500 uppercase mt-2 text-center leading-tight">Server<br/>Stability</span>
            </div>

            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16 flex items-center justify-center rounded-full border-4 border-green-500 bg-green-50">
                <span className="font-bold text-sm text-green-700">ACTIVE</span>
              </div>
              <span className="text-[10px] font-bold text-gray-500 uppercase mt-2 text-center leading-tight">AI<br/>Status</span>
            </div>
          </div>
        </div>

        {/* Server Selection */}
        <div>
          <SectionTitle title="Server Selection" />
          <div className="space-y-2">
            {servers.map((server) => (
              <div 
                key={server.id} 
                onClick={() => setActiveServer(server.id)}
                className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full border-2 border-white shadow-sm flex items-center justify-center relative">
                     <div className={cn("w-2.5 h-2.5 rounded-full", activeServer === server.id ? "bg-red-500" : (server.isPro ? "bg-red-500" : "bg-green-500"))} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-xs">{server.name}</span>
                      {server.isPro && <span className="bg-red-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">Pro</span>}
                    </div>
                    <span className="text-[10px] text-gray-500">Ping: {server.ping}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                    {server.users}
                  </span>
                  <span className="text-[10px] font-bold text-green-500 border border-green-200 bg-green-50 px-2 py-0.5 rounded">ONLINE</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <Check className="w-4 h-4" />
          SAVE SETTINGS
        </button>

      </div>
    </Card>
  );
}
