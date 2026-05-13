import { PredictionSettingsPanel } from '@/src/components/dashboard/PredictionSettingsPanel';
import { ThemeNotificationPanel } from '@/src/components/dashboard/ThemeNotificationPanel';
import { SecurityEnginePanel } from '@/src/components/dashboard/SecurityEnginePanel';
import { LiveActivityPanel } from '@/src/components/dashboard/LiveActivityPanel';
import { SoundAppSettingsPanel } from '@/src/components/dashboard/SoundAppSettingsPanel';
import { QuickActionsScannerPanel } from '@/src/components/dashboard/QuickActionsScannerPanel';
import { PremiumFeaturesVIPPanel } from '@/src/components/dashboard/PremiumFeaturesVIPPanel';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 py-6 pb-12 font-sans selection:bg-red-200">
      <main className="max-w-[1200px] mx-auto px-4 mt-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          
          {/* Column 1 */}
          <div className="space-y-6 flex flex-col">
            <PredictionSettingsPanel />
            <div className="flex flex-col gap-6 flex-1">
              <LiveActivityPanel />
              <SoundAppSettingsPanel />
            </div>
          </div>

          {/* Column 2 */}
          <div className="space-y-6 flex flex-col">
            <ThemeNotificationPanel />
            <QuickActionsScannerPanel />
          </div>

          {/* Column 3 */}
          <div className="space-y-6 flex flex-col">
            <SecurityEnginePanel />
            <PremiumFeaturesVIPPanel />
          </div>

        </div>
      </main>
    </div>
  );
}

