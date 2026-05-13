import { Card, CardHeader, SectionTitle } from '../ui';
import { ShieldCheck, ShieldBan, LockKeyhole, Fingerprint, Microchip, ArrowRight } from 'lucide-react';

export function SecurityEnginePanel() {
  return (
    <Card>
      <CardHeader title="Settings" />
      <div className="p-4 space-y-6">
        
        {/* Security Panel */}
        <div>
          <SectionTitle title="Security Panel" />
          <div className="space-y-3">
            <SecurityItem icon={ShieldCheck} title="Alpha Shield" subtitle="Enabled" active />
            <SecurityItem icon={ShieldBan} title="Anti Ban System" subtitle="Enabled" active />
            <SecurityItem icon={LockKeyhole} title="Secure Connection" subtitle="Enabled" active />
            <SecurityItem icon={Fingerprint} title="AI Encryption" subtitle="Enabled" active />
          </div>
        </div>

        {/* AI Engine Information */}
        <div>
          <SectionTitle title="AI Engine Information" />
          <div className="flex items-center gap-4 border border-gray-100 rounded-xl p-3 bg-gray-50/50">
            {/* Visual Chip */}
            <div className="relative w-16 h-16 flex-shrink-0 flex items-center justify-center">
              <div className="absolute inset-0 border-2 border-red-500 rounded-sm" />
              <div className="absolute inset-2 bg-red-100 border border-red-200" />
              <Microchip className="w-8 h-8 text-red-600 relative z-10" />
              {/* Fake pins */}
              <div className="absolute top-0 -translate-y-1/2 left-0 right-0 flex justify-around px-2"><div className="w-1 h-2 bg-red-500"/><div className="w-1 h-2 bg-red-500"/><div className="w-1 h-2 bg-red-500"/></div>
              <div className="absolute bottom-0 translate-y-1/2 left-0 right-0 flex justify-around px-2"><div className="w-1 h-2 bg-red-500"/><div className="w-1 h-2 bg-red-500"/><div className="w-1 h-2 bg-red-500"/></div>
              <div className="absolute left-0 -translate-x-1/2 top-0 bottom-0 flex flex-col justify-around py-2"><div className="w-2 h-1 bg-red-500"/><div className="w-2 h-1 bg-red-500"/><div className="w-2 h-1 bg-red-500"/></div>
              <div className="absolute right-0 translate-x-1/2 top-0 bottom-0 flex flex-col justify-around py-2"><div className="w-2 h-1 bg-red-500"/><div className="w-2 h-1 bg-red-500"/><div className="w-2 h-1 bg-red-500"/></div>
            </div>
            
            <div className="flex-1 space-y-1.5 text-xs font-bold text-gray-700 uppercase">
              <div className="flex justify-between">
                <span>Engine :</span> <span className="text-black">NEXUS AI V2.2</span>
              </div>
              <div className="flex justify-between">
                <span>Status :</span> <span className="text-green-500">ONLINE</span>
              </div>
              <div className="flex justify-between">
                <span>Scan Speed :</span> <span className="text-black">0.2s</span>
              </div>
              <div className="flex justify-between">
                <span>Pattern Mode:</span> <span className="text-green-500">ACTIVE</span>
              </div>
            </div>
          </div>
        </div>

        {/* Prediction Statistics */}
        <div>
          <SectionTitle title="Prediction Statistics" />
          <div className="grid grid-cols-2 gap-4">
            <StatBox label="Total Predictions" value="12,582" />
            <StatBox label="Win Rate" value="92%" />
            <StatBox label="Current Streak" value="18 WIN" />
            <StatBox label="Last 10 Accuracy" value="90%" />
          </div>
        </div>

        {/* Go Premium */}
        <div className="relative rounded-xl overflow-hidden cursor-pointer group">
          <div className="absolute inset-0 bg-gradient-to-r from-red-800 to-red-600" />
          {/* Diamond Graphic Background - using simple CSS shapes instead of image for stability */}
          <div className="absolute -right-6 -top-6 w-32 h-32 bg-yellow-500/20 rounded-full blur-xl" />
          <div className="relative p-4 flex flex-col items-start text-white">
            <h3 className="font-bold text-lg leading-tight uppercase">GO PREMIUM</h3>
            <p className="text-[10px] text-white/80 mt-1 mb-4">Unlock Ultra Servers<br/>& Premium Signals</p>
            <div className="self-end bg-white text-red-600 text-xs font-bold px-4 py-1.5 rounded-full flex items-center justify-center gap-1 group-hover:scale-105 transition-transform">
              UPGRADE NOW
            </div>
          </div>
        </div>

      </div>
    </Card>
  );
}

function SecurityItem({ icon: Icon, title, subtitle, active }: { icon: any, title: string, subtitle: string, active: boolean }) {
  return (
    <div className="flex items-center justify-between p-1">
      <div className="flex items-center gap-4">
        <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center text-green-600 shadow-sm border border-green-100">
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <div className="font-bold text-sm text-gray-800">{title}</div>
          <div className="text-[10px] text-green-600 font-bold uppercase">{subtitle}</div>
        </div>
      </div>
      <div className="w-5 h-5 rounded-full bg-green-500 flex flex-shrink-0 items-center justify-center text-white p-1 shadow-md">
        <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
      </div>
    </div>
  );
}

function StatBox({ label, value }: { label: string, value: string }) {
  return (
    <div className="text-center py-2">
      <div className="text-[9px] font-bold text-gray-400 uppercase tracking-wider mb-1">{label}</div>
      <div className="text-xl font-bold text-gray-800">{value}</div>
    </div>
  );
}
