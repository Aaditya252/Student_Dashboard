import { AiPredictionCard } from "@/components/dashboard/ai-prediction-card";
import { NotificationsBar } from "@/components/dashboard/notifications-bar";
import { TodaysMenuCard } from "@/components/dashboard/todays-menu-card";
import { WalletCard } from "@/components/dashboard/wallet-card";
import { WastageTrendCard } from "@/components/dashboard/wastage-trend-card";

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <NotificationsBar />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-6 lg:col-span-2">
           <TodaysMenuCard />
           <WastageTrendCard />
        </div>
        <div className="flex flex-col gap-6 lg:col-span-1">
          <AiPredictionCard />
          <WalletCard />
        </div>
      </div>
    </div>
  );
}
