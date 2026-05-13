import React, { useState } from 'react';
import { SectionTitle, Toggle } from '../ui';
import { ChevronRight, LogOut, Volume2, Vibrate, Bell, Moon, Globe, Trash, RefreshCw } from 'lucide-react';

export function SoundAppSettingsPanel() {
  const [sounds, setSounds] = useState({ click: true, vibration: true, notification: true });
  const [dark, setDark] = useState(false);

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-full">
      <div className="p-4 space-y-6 flex-1">
        
        {/* Sound Settings */}
        <div>
          <SectionTitle title="Sound Settings" />
          <div className="space-y-4">
            <ToggleRow icon={<Volume2 className="w-5 h-5 text-red-500" />} label="Enable Click Sound" value={sounds.click} onChange={v => setSounds(p => ({...p, click: v}))} />
            <ToggleRow icon={<Vibrate className="w-5 h-5 text-red-500" />} label="Vibration Feedback" value={sounds.vibration} onChange={v => setSounds(p => ({...p, vibration: v}))} />
            <ToggleRow icon={<Bell className="w-5 h-5 text-red-500" />} label="Notification Sound" value={sounds.notification} onChange={v => setSounds(p => ({...p, notification: v}))} />
          </div>
        </div>

        {/* App Settings */}
        <div className="pt-2">
          <SectionTitle title="App Settings" />
          <div className="space-y-2">
            <ToggleRow icon={<Moon className="w-5 h-5 text-gray-500" />} label="Auto Dark Mode" value={dark} onChange={setDark} />
            <ActionRow icon={<Globe className="w-5 h-5 text-gray-500" />} label="Language" value="English" />
            <ActionRow icon={<Trash className="w-5 h-5 text-gray-500" />} label="Clear Cache" value="32.5 MB" />
            <ActionRow icon={<RefreshCw className="w-5 h-5 text-gray-500" />} label="Check Updates" value="V 2.2.0" />
          </div>
        </div>
      </div>

      {/* Logout Button */}
      <div className="p-4 pt-0">
         <button className="w-full bg-white border border-gray-200 hover:bg-red-50 text-red-600 font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <LogOut className="w-4 h-4" />
          LOGOUT
        </button>
      </div>
    </div>
  );
}

function ToggleRow({ icon, label, value, onChange }: { icon: React.ReactNode, label: string, value: boolean, onChange: (v: boolean) => void }) {
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-5 h-5 flex items-center justify-center">{icon}</div>
        <span className="text-xs font-medium text-gray-700">{label}</span>
      </div>
      <Toggle checked={value} onChange={onChange} />
    </div>
  );
}

function ActionRow({ icon, label, value }: { icon: React.ReactNode, label: string, value: string }) {
  return (
    <div className="flex items-center justify-between py-1.5 cursor-pointer hover:bg-gray-50 rounded-md px-1 -mx-1 transition-colors">
      <div className="flex items-center gap-3">
        <div className="w-5 h-5 flex items-center justify-center">{icon}</div>
        <span className="text-xs font-medium text-gray-700">{label}</span>
      </div>
      <div className="flex items-center gap-1 text-gray-500">
        <span className="text-[10px] font-bold">{value}</span>
        <ChevronRight className="w-4 h-4" />
      </div>
    </div>
  );
}
