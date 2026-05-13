import React from 'react';
import { cn } from '@/src/lib/utils';
import { Settings } from 'lucide-react';

export function Card({ className, children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={cn("bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden", className)}>
      {children}
    </div>
  );
}

export function CardHeader({ title, className }: { title: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-2 p-4 border-b border-gray-100 text-red-600 font-bold", className)}>
      <Settings className="w-5 h-5 fill-red-600 text-white" />
      <span className="tracking-wide uppercase text-sm">{title}</span>
    </div>
  );
}

export function SectionTitle({ title, className }: { title: string; className?: string }) {
  return (
    <h3 className={cn("text-xs font-bold text-gray-800 uppercase tracking-wider mb-4", className)}>
      {title}
    </h3>
  );
}

export function Toggle({ 
  checked, 
  onChange 
}: { 
  checked: boolean; 
  onChange?: (checked: boolean) => void;
}) {
  return (
    <div 
      className={cn(
        "w-10 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors duration-200 ease-in-out",
        checked ? "bg-red-600" : "bg-gray-300"
      )}
      onClick={() => onChange?.(!checked)}
    >
      <div 
        className={cn(
          "bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-200 ease-in-out",
          checked ? "translate-x-4" : "translate-x-0"
        )}
      />
    </div>
  );
}
