import { ManagementCardTemp } from "@/components/temp/ui/ManagementCardTemp";
import { DataTable } from "@/components/temp/ui/DataTable";
import { ToggleButtonGroup } from "@/components/temp/ui/ToggleButtonGroup";
import { N2RData } from "@/types/restaurantTemp";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";

interface N2RManagementCardTempProps {
  data: N2RData;
}

export const N2RManagementCardTemp = ({ data: initialData }: N2RManagementCardTempProps) => {
  const [data, setData] = useState(initialData);

  const handleApprovedChange = (value: string) => {
    setData({ ...data, approved: value as "yes" | "no" | "later" });
  };

  const handleConvertedChange = (value: string) => {
    setData({ ...data, converted: value as "yes" | "no" | "later" });
  };

  const handlePitchSlotToggle = (id: string) => {
    setData({
      ...data,
      pitchSlots: data.pitchSlots.map((slot) =>
        slot.id === id ? { ...slot, checked: !slot.checked } : slot
      ),
    });
  };

  // Calculate conversion rate
  const conversionRate = data.funnelStats.requested > 0
    ? Math.round((data.funnelStats.converted / data.funnelStats.requested) * 100)
    : 0;

  return (
    <ManagementCardTemp
      title="N2R"
      subtitle="New to Regular"
    >
      {/* Current Status Table */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Current Status</h4>
        <DataTable
          headers={["AdV-", "LA-"]}
          rows={[[data.currentStatus.adv, data.currentStatus.la]]}
        />
      </div>

      {/* Funnel Stats */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Funnel Stats</h4>
        <div className="space-y-3 p-4 border border-border rounded-lg bg-muted/30">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Requested</span>
            <span className="text-lg font-bold text-foreground">
              {data.funnelStats.requested}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Approached</span>
            <span className="text-lg font-bold text-[hsl(var(--status-warning))]">
              {data.funnelStats.approached}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Converted</span>
            <span className="text-lg font-bold text-[hsl(var(--status-success))]">
              {data.funnelStats.converted}
            </span>
          </div>
          <div className="pt-2 border-t border-border">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-muted-foreground">Conversion Rate</span>
              <span className="text-xs font-semibold">{conversionRate}%</span>
            </div>
            <Progress value={conversionRate} className="h-2" />
          </div>
        </div>
      </div>

      {/* Suggested Edits Table */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Suggested Edits</h4>
        <DataTable
          headers={["LA", "MM", "UM", "Cuisine"]}
          rows={[
            [
              data.suggestedEdits.la,
              data.suggestedEdits.mm,
              data.suggestedEdits.um,
              data.suggestedEdits.cuisine,
            ],
          ]}
        />
      </div>

      {/* Pitch Slots */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Pitch Slots</h4>
        <div className="space-y-2">
          {data.pitchSlots.map((slot) => (
            <div key={slot.id} className="flex items-center gap-2">
              <Checkbox
                id={`n2r-slot-${slot.id}`}
                checked={slot.checked}
                onCheckedChange={() => handlePitchSlotToggle(slot.id)}
              />
              <label
                htmlFor={`n2r-slot-${slot.id}`}
                className="text-sm text-foreground cursor-pointer"
              >
                {slot.name}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3 pt-2">
        <ToggleButtonGroup
          label="Approved"
          value={data.approved}
          onChange={handleApprovedChange}
          options={["yes", "no", "later"]}
        />
        <ToggleButtonGroup
          label="Converted"
          value={data.converted}
          onChange={handleConvertedChange}
          options={["yes", "no", "later"]}
        />
      </div>
    </ManagementCardTemp>
  );
};

