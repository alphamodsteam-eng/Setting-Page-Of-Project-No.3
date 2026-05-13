import { Card, CardHeader, SectionTitle } from '../ui';
import { Eraser, RotateCw, Power, Headset, MessageCircle, CloudDownload } from 'lucide-react';
import { AIScannerPanel } from './AIScannerPanel';

const actions = [
  { icon: Eraser, label: 'CLEAR CACHE', color: 'text-red-500' },
  { icon: RotateCw, label: 'REFRESH SERVER', color: 'text-red-500' },
  { icon: Power, label: 'RESTART AI', color: 'text-red-500' },
  { icon: Headset, label: 'CONTACT SUPPORT', color: 'text-red-500' },
  { icon: MessageCircle, label: 'JOIN TELEGRAM', color: 'text-red-500' },
  { icon: CloudDownload, label: 'CHECK UPDATES', color: 'text-red-500' },
];

export function QuickActionsScannerPanel() {
  return (
    <Card className="flex flex-col">
      <CardHeader title="Settings" />
      <div className="p-4 space-y-6 flex-1 flex flex-col">
        
        {/* Quick Actions */}
        <div>
          <SectionTitle title="Quick Actions" />
          <div className="grid grid-cols-3 gap-2">
            {actions.map((action, i) => (
              <button key={i} className="flex flex-col items-center justify-center p-3 rounded-xl border border-gray-100 hover:border-red-200 hover:bg-red-50/50 transition-colors bg-white shadow-sm gap-2">
                <action.icon className="w-6 h-6 text-red-600" />
                <span className="text-[8px] font-bold text-gray-700 uppercase leading-tight text-center">{action.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* AI Scanner */}
        <div className="flex-1 flex flex-col">
           <AIScannerPanel />
        </div>

      </div>
    </Card>
  );
}
