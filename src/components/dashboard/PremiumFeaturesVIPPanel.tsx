import { Card, CardHeader, SectionTitle } from '../ui';
import { Gem, Sparkles } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { useState } from 'react';

const features = [
  "Ultra Fast Predictions",
  "VIP Server Access",
  "Premium Signals",
  "Higher Accuracy",
];

export function PremiumFeaturesVIPPanel() {
  return (
    <Card className="flex flex-col">
      <CardHeader title="Settings" />
      <div className="p-4 space-y-6 flex-1">
        
        {/* Premium Features */}
        <div>
          <SectionTitle title="Premium Features" />
          <div className="space-y-3">
            {features.map((feature, i) => (
              <div key={i} className="flex justify-between items-center text-sm font-bold text-gray-700">
                <div className="flex items-center gap-3">
                  <Gem className="w-4 h-4 text-orange-400 fill-orange-400" />
                  {feature}
                </div>
                <span className="text-[10px] text-red-500 bg-red-50 px-2 py-0.5 rounded border border-red-100 uppercase">PRO</span>
              </div>
            ))}
          </div>
        </div>

        {/* About App */}
        <div className="pt-4 border-t border-gray-100 flex items-center gap-4">
           <div className="w-14 h-14 bg-[#b30000] rounded-2xl flex items-center justify-center text-white font-bold text-xl relative shadow-md">
             <div className="absolute inset-0 bg-white/10 rounded-2xl" />
             α
           </div>
           <div>
             <div className="font-bold text-sm text-gray-900">Alpha Advance Server</div>
             <div className="text-[10px] text-gray-500 font-medium">NEXUS AI Prediction System</div>
             <div className="text-[10px] text-gray-400 mt-1 cursor-pointer">Version 2.2.0</div>
           </div>
        </div>

      </div>
    </Card>
  );
}
