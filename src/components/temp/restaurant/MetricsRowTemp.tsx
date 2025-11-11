import { MetricCardTemp } from "@/components/temp/ui/MetricCardTemp";
import { RestaurantMetrics } from "@/types/restaurantTemp";
import { Grid3x3, TrendingUp, DollarSign, UtensilsCrossed } from "lucide-react";

interface MetricsRowTempProps {
  metrics: RestaurantMetrics;
  cuisine: string;
}

export const MetricsRowTemp = ({ metrics, cuisine }: MetricsRowTempProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCardTemp
        title="Active Drives"
        value={metrics.activeDrives}
        icon={Grid3x3}
        variant="primary"
      />
      <MetricCardTemp
        title="ZVD.PO"
        value={metrics.zvdPo}
        icon={TrendingUp}
        variant="success"
        description="Zero Value Delivery Per Order"
      />
      <MetricCardTemp
        title="ADS Budget"
        value={`₹${metrics.adsBudget.total.toLocaleString()}`}
        icon={DollarSign}
        variant="warning"
        progress={metrics.adsBudget.percentage}
        description={`₹${metrics.adsBudget.utilized.toLocaleString()} utilized`}
      />
      <MetricCardTemp
        title="Cuisine"
        value={cuisine}
        icon={UtensilsCrossed}
        variant="default"
      />
    </div>
  );
};

