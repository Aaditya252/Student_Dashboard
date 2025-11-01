import { MealSelectionCard } from "@/components/dashboard/meal-selection-card";
import { TiffinServiceCard } from "@/components/dashboard/tiffin-service-card";
import { DeliveryTrackingCard } from "@/components/dashboard/delivery-tracking-card";
import { FeedbackRatingsCard } from "@/components/dashboard/feedback-ratings-card";
import { WalletZone } from "@/components/dashboard/wallet-zone";
import { QuickActions } from "@/components/dashboard/quick-actions";
import { TipJarCard } from "@/components/dashboard/tip-jar-card";
import { ThemePersonalizationCard } from "@/components/dashboard/theme-personalization-card";
import { NotificationsBar } from "@/components/dashboard/notifications-bar";
import { WastageTrendCard } from "@/components/dashboard/wastage-trend-card";
import { AiPredictionCard } from "@/components/dashboard/ai-prediction-card";

export default function Home() {
  return (
    <div className="flex flex-col gap-6">
      <NotificationsBar />
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <div className="flex flex-col gap-6 xl:col-span-2">
           <QuickActions />
           <MealSelectionCard />
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <WastageTrendCard />
            <AiPredictionCard />
           </div>
           <TiffinServiceCard />
           <DeliveryTrackingCard />
        </div>
        <div className="flex flex-col gap-6 xl:col-span-1">
          <WalletZone />
          <FeedbackRatingsCard />
          <TipJarCard />
          <ThemePersonalizationCard />
        </div>
      </div>
    </div>
  );
}
