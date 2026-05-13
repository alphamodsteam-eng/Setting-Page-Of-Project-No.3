import { useState, useEffect } from 'react';
import { Card, SectionTitle } from '../ui';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Loader2, Play } from 'lucide-react';

const scanSteps = [
  "Analyzing patterns",
  "Checking volatility",
  "Detecting movements",
  "Generating prediction"
];

export function AIScannerPanel() {
  const [isScanning, setIsScanning] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    
    if (isScanning) {
      if (currentStep < scanSteps.length) {
        timeout = setTimeout(() => {
          setCurrentStep(prev => prev + 1);
        }, 1200); // Progress every 1.2s
      } else {
        // Done scanning
        timeout = setTimeout(() => {
          setIsScanning(false);
          setCurrentStep(-1);
        }, 2000);
      }
    }

    return () => clearTimeout(timeout);
  }, [isScanning, currentStep]);

  const startScan = () => {
    setIsScanning(true);
    setCurrentStep(0);
  };

  return (
    <div className="flex flex-col h-full">
      <SectionTitle title="AI Scanner" className="px-4" />
      <div className="bg-[#1a0b0b] rounded-xl p-6 relative overflow-hidden flex-1 border border-red-900/30">
        {/* Radar Background Animation */}
        <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
          <div className="relative w-48 h-48">
            <div className="absolute inset-0 border border-red-500 rounded-full" />
            <div className="absolute inset-4 border border-red-500/50 rounded-full" />
            <div className="absolute inset-8 border border-red-500/30 rounded-full" />
            <div className="absolute inset-0 border-t border-red-500 rounded-full" />
            
            {isScanning && (
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/20 to-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                style={{ transformOrigin: "center" }}
              />
            )}
            
            {/* Crosshairs */}
            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-red-500/30" />
            <div className="absolute left-0 right-0 top-1/2 h-px bg-red-500/30" />
          </div>
        </div>

        <div className="relative z-10 mb-6">
          <h4 className="text-red-500 font-bold mb-4 font-mono text-sm">
            {isScanning ? "SCANNING MARKET..." : "SYSTEM IDLE"}
          </h4>
          
          <div className="space-y-3">
            {scanSteps.map((step, index) => {
              const isCompleted = currentStep > index;
              const isActive = currentStep === index && isScanning;
              const isWaiting = currentStep < index || !isScanning;

              return (
                <div key={step} className="flex items-center text-sm font-mono tracking-tight">
                  <div className="w-8 flex-shrink-0">
                    {isCompleted && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                    {isActive && <Loader2 className="w-4 h-4 text-red-500 animate-spin" />}
                    {isWaiting && <div className="w-4 h-4 border-2 border-red-900 rounded-full" />}
                  </div>
                  <span className={isCompleted || isActive ? "text-white" : "text-gray-500"}>
                    {step}
                  </span>
                  {isActive && (
                    <motion.span 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="ml-auto text-red-500"
                    >
                      ...
                    </motion.span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 flex justify-center text-xs text-red-500 font-mono mb-4">
          AI SCAN SPEED : {isScanning ? "0.2s" : "STANDBY"}
        </div>
      </div>

      <button 
        onClick={startScan}
        disabled={isScanning}
        className="w-full mt-4 bg-red-600 hover:bg-red-700 disabled:bg-red-900 disabled:cursor-not-allowed text-white rounded-lg py-3 font-bold flex items-center justify-center gap-2 transition-colors relative overflow-hidden group"
      >
        <span className="relative z-10 flex items-center gap-2">
          {isScanning ? (
            <>SCAN IN PROGRESS...</>
          ) : (
            <><Play className="w-4 h-4 fill-white" /> START NEW SCAN</>
          )}
        </span>
        {!isScanning && (
          <div className="absolute inset-0 bg-gradient-to-r from-red-600 via-red-500 to-red-600 opacity-0 group-hover:opacity-100 transition-opacity" />
        )}
      </button>
    </div>
  );
}
