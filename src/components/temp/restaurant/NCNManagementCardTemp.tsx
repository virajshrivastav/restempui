import { ManagementCardTemp } from "@/components/temp/ui/ManagementCardTemp";
import { DataTable } from "@/components/temp/ui/DataTable";
import { ToggleButtonGroup } from "@/components/temp/ui/ToggleButtonGroup";
import { NCNData } from "@/types/restaurantTemp";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { useState } from "react";

interface NCNManagementCardTempProps {
  data: NCNData;
}

export const NCNManagementCardTemp = ({ data: initialData }: NCNManagementCardTempProps) => {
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

  return (
    <ManagementCardTemp
      title="NCN"
      subtitle="New Customer Notification"
    >
      {/* Priorities Table */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Priorities</h4>
        <DataTable
          headers={["Basis", "Stepper", "Flash Sale"]}
          rows={[
            [
              data.priorities.basis,
              data.priorities.stepper || "-",
              data.priorities.flashSale || "-",
            ],
          ]}
        />
      </div>

      {/* Status Table */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Status</h4>
        <DataTable
          headers={["", "Basis", "Flash Sale", "Stepper"]}
          rows={[
            ["LA", data.status.la.basis, data.status.la.flashSale || "-", data.status.la.stepper || "-"],
            ["MM", data.status.mm.basis, data.status.mm.flashSale || "-", data.status.mm.stepper || "-"],
            ["UM", data.status.um.basis, data.status.um.flashSale || "-", data.status.um.stepper || "-"],
          ]}
        />
      </div>

      {/* Suggested Offers */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Suggested Offers</h4>
        <div className="space-y-2">
          {data.suggestedOffers.map((offer) => (
            <div
              key={offer.id}
              className="p-3 border border-border rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <Badge variant="outline" className="mb-1">
                    {offer.type}
                  </Badge>
                  <p className="text-sm text-foreground">{offer.description}</p>
                </div>
                {offer.discount && (
                  <span className="text-sm font-semibold text-primary">
                    {offer.discount}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pitch Slots */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Pitch Slots</h4>
        <div className="space-y-2">
          {data.pitchSlots.map((slot) => (
            <div key={slot.id} className="flex items-center gap-2">
              <Checkbox
                id={`ncn-slot-${slot.id}`}
                checked={slot.checked}
                onCheckedChange={() => handlePitchSlotToggle(slot.id)}
              />
              <label
                htmlFor={`ncn-slot-${slot.id}`}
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

