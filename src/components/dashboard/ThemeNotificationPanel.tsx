import React, { useState } from 'react';
import { Card, CardHeader, SectionTitle, Toggle } from '../ui';
import { Flame, Activity, Terminal, MoonStar, Hexagon, BellRing, Send, Wrench, RefreshCcw } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const themes = [
  { id: 'red', name: 'RED DEVIL', icon: Flame, color: 'text-red-500', active: true },
  { id: 'neon', name: 'NEON GREEN', icon: Activity, color: 'text-green-500' },
  { id: 'cyan', name: 'CYBER BLUE', icon: Terminal, color: 'text-cyan-500' },
  { id: 'dark', name: 'DARK PRO', icon: MoonStar, color: 'text-gray-800' },
  { id: 'purple', name: 'PURPLE ULTRA', icon: Hexagon, color: 'text-purple-500' },
];

export function ThemeNotificationPanel() {
  const [activeTheme, setActiveTheme] = useState('red');
  const [alerts, setAlerts] = useState({ result: true, telegram: true, maintenance: true, autoUpdate: true });

  return (
    <Card>
      <CardHeader title="Settings" />
      <div className="p-4 space-y-6">
        
        {/* Theme Customizer */}
        <div>
          <SectionTitle title="Theme Customizer" />
          <div className="grid grid-cols-3 gap-2">
            {themes.slice(0, 3).map(theme => (
              <ThemeButton key={theme.id} theme={theme} isActive={activeTheme === theme.id} onClick={() => setActiveTheme(theme.id)} />
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2 w-2/3 mx-auto">
            {themes.slice(3, 5).map(theme => (
              <ThemeButton key={theme.id} theme={theme} isActive={activeTheme === theme.id} onClick={() => setActiveTheme(theme.id)} />
            ))}
          </div>
        </div>

        {/* Preview */}
        <div>
          <SectionTitle title="Preview" />
          <div className="bg-[#b30000] rounded-xl p-2 pb-0 overflow-hidden text-white relative h-32">
            {/* Fake App Preview */}
            <div className="flex justify-between items-center mb-2 px-2">
              <div className="w-4 h-4 rounded-full bg-white/20" />
              <div className="text-[10px] font-bold">ALPHA ADVANCE SERVER</div>
              <div className="w-4 h-0.5 bg-white/50" />
            </div>
            <div className="space-y-1 mt-4 px-2">
              <div className="h-6 bg-white/10 rounded-md backdrop-blur-sm flex items-center justify-between px-2">
                <div className="w-16 h-2 bg-white/30 rounded" />
                <div className="w-4 h-4 rounded-full bg-white/20" />
              </div>
              <div className="h-6 bg-white/10 rounded-md backdrop-blur-sm flex items-center justify-between px-2">
                <div className="w-12 h-2 bg-white/30 rounded" />
                <div className="w-8 h-2 bg-white/20 rounded" />
              </div>
               <div className="h-6 bg-white/10 rounded-md backdrop-blur-sm flex items-center justify-between px-2">
                <div className="w-20 h-2 text-[8px] font-mono leading-none bg-white/30 rounded text-transparent">data data</div>
                <div className="flex gap-1">
                  <div className="w-3 h-3 rounded bg-red-400" />
                  <div className="w-3 h-3 rounded bg-green-400" />
                </div>
              </div>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#b30000] via-transparent to-transparent pointer-events-none" />
          </div>
          <button className="w-full mt-3 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 rounded-lg text-sm transition-colors">
            APPLY THEME
          </button>
        </div>

        {/* Notifications */}
        <div>
          <SectionTitle title="Notification Settings" />
          <div className="space-y-4">
            <ToggleRow icon={<BellRing className="w-5 h-5 text-red-500" />} label="Result Alerts" value={alerts.result} onChange={(v) => setAlerts(p => ({...p, result: v}))} />
            <ToggleRow icon={<Send className="w-5 h-5 text-blue-500" />} label="Telegram Alerts" value={alerts.telegram} onChange={(v) => setAlerts(p => ({...p, telegram: v}))} />
            <ToggleRow icon={<Wrench className="w-5 h-5 text-orange-500" />} label="Server Maintenance Alerts" value={alerts.maintenance} onChange={(v) => setAlerts(p => ({...p, maintenance: v}))} />
            <ToggleRow icon={<RefreshCcw className="w-5 h-5 text-red-500" />} label="Auto Prediction Update" value={alerts.autoUpdate} onChange={(v) => setAlerts(p => ({...p, autoUpdate: v}))} />
          </div>
        </div>

      </div>
    </Card>
  );
}

function ThemeButton({ theme, isActive, onClick }: { key?: string | number, theme: any, isActive: boolean, onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center p-2 rounded-lg border-2 transition-all cursor-pointer bg-white relative",
        isActive ? "border-red-500 shadow-md transform scale-105" : "border-gray-100 hover:border-gray-200"
      )}
    >
      {isActive && <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white" />}
      <div className={cn("w-8 h-8 rounded mb-1 flex items-center justify-center bg-gray-50", theme.color)}>
        <theme.icon className="w-5 h-5" />
      </div>
      <span className={cn("text-[8px] font-bold text-center leading-tight uppercase", isActive ? "text-red-600" : "text-gray-500")}>
        {theme.name}
      </span>
    </button>
  );
}

function ToggleRow({ icon, label, value, onChange }: { icon: React.ReactNode, label: string, value: boolean, onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 flex items-center justify-center">{icon}</div>
        <span className="text-sm font-medium text-gray-700">{label}</span>
      </div>
      <Toggle checked={value} onChange={onChange} />
    </div>
  );
}
