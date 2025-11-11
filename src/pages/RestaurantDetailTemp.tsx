import { useState } from "react";
import { RestaurantHeaderTemp } from "@/components/temp/restaurant/RestaurantHeaderTemp";
import { MetricsRowTemp } from "@/components/temp/restaurant/MetricsRowTemp";
import { NCNManagementCardTemp } from "@/components/temp/restaurant/NCNManagementCardTemp";
import { N2RManagementCardTemp } from "@/components/temp/restaurant/N2RManagementCardTemp";
import { ItemsManagementCardTemp } from "@/components/temp/restaurant/ItemsManagementCardTemp";
import { PromotionalSectionTemp } from "@/components/temp/restaurant/PromotionalSectionTemp";
import { CommentsSectionTemp } from "@/components/temp/restaurant/CommentsSectionTemp";
import { mockRestaurantData } from "@/lib/mockData/restaurantTempData";

const RestaurantDetailTemp = () => {
  const [data] = useState(mockRestaurantData);

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-4 md:p-6 lg:p-8 space-y-6 animate-fade-in">
        {/* Header */}
        <RestaurantHeaderTemp restaurant={data.restaurant} />

        {/* Metrics Row */}
        <MetricsRowTemp
          metrics={data.metrics}
          cuisine={data.restaurant.cuisine}
        />

        {/* Three-Column Layout - Drive Modules */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <NCNManagementCardTemp data={data.ncn} />
          <N2RManagementCardTemp data={data.n2r} />
          <ItemsManagementCardTemp data={data.items} />
        </div>

        {/* Promotional Section */}
        <PromotionalSectionTemp data={data.promotional} />

        {/* Comments Section */}
        <CommentsSectionTemp comments={data.comments} />
      </div>
    </div>
  );
};

export default RestaurantDetailTemp;

