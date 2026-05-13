import { Settings } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-[#b30000] text-white py-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background subtle noise or curve could go here */}
      <h1 className="text-3xl md:text-5xl font-black italic tracking-tighter mb-2" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
        ALPHA ADVANCE SERVER
      </h1>
      <div className="flex items-center gap-2 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-sm">
        <Settings className="w-5 h-5 animate-spin-slow" />
        <span className="font-bold tracking-widest text-sm uppercase">Settings</span>
      </div>
    </header>
  );
}
