import { ManagementCardTemp } from "@/components/temp/ui/ManagementCardTemp";
import { ItemsData } from "@/types/restaurantTemp";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Plus } from "lucide-react";

interface ItemsManagementCardTempProps {
  data: ItemsData;
}

export const ItemsManagementCardTemp = ({ data }: ItemsManagementCardTempProps) => {
  return (
    <ManagementCardTemp
      title="Menu Items"
      subtitle="Dish Suggestions & Management"
    >
      {/* Current Menu Items */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Current Menu Items</h4>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {data.menuItems.map((item) => (
            <div
              key={item.id}
              className="p-3 border border-border rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-foreground">
                      {item.name}
                    </span>
                    <Badge
                      variant={item.status === "active" ? "default" : "outline"}
                      className={
                        item.status === "active"
                          ? "bg-[hsl(var(--status-success))]/10 text-[hsl(var(--status-success))] border-[hsl(var(--status-success))]/20"
                          : ""
                      }
                    >
                      {item.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{item.category}</p>
                </div>
                <span className="text-sm font-semibold text-foreground">
                  ₹{item.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Items to Add */}
      <div>
        <h4 className="text-sm font-semibold mb-2">Items to Add</h4>
        <div className="p-4 border border-border rounded-lg bg-muted/30">
          <div className="space-y-2 mb-3">
            {data.itemsToAdd.map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2 text-sm text-foreground"
              >
                <Plus className="w-4 h-4 text-primary" />
                <span>{item}</span>
              </div>
            ))}
          </div>
          {data.scheduledDate && (
            <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2 border-t border-border">
              <Calendar className="w-3 h-3" />
              <span>
                Scheduled: {new Date(data.scheduledDate).toLocaleDateString()}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Action Button */}
      <Button variant="outline" className="w-full">
        <Plus className="w-4 h-4 mr-2" />
        Add New Item
      </Button>
    </ManagementCardTemp>
  );
};

