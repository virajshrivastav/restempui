import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Phone, Mail, Share2 } from "lucide-react";
import { RestaurantTempData } from "@/types/restaurantTemp";
import { useNavigate } from "react-router-dom";

interface RestaurantHeaderTempProps {
  restaurant: RestaurantTempData;
}

export const RestaurantHeaderTemp = ({ restaurant }: RestaurantHeaderTempProps) => {
  const navigate = useNavigate();

  const handleWhatsApp = () => {
    if (restaurant.phone) {
      window.open(`https://wa.me/${restaurant.phone.replace(/\s/g, "")}`, "_blank");
    }
  };

  const handleMail = () => {
    if (restaurant.email) {
      window.location.href = `mailto:${restaurant.email}`;
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: restaurant.name,
        text: `Check out ${restaurant.name} - ${restaurant.location}`,
        url: window.location.href,
      });
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg shadow-sm p-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        {/* Left Section - Restaurant Info */}
        <div className="flex items-start gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/kam-hub")}
            className="hover:bg-muted"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-2xl font-bold text-foreground">
                {restaurant.name}
              </h1>
              <Badge variant="outline" className="bg-muted">
                {restaurant.cuisine}
              </Badge>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span className="font-medium">{restaurant.id}</span>
              <span>•</span>
              <span>{restaurant.location}</span>
            </div>
          </div>
        </div>

        {/* Right Section - Action Buttons */}
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleWhatsApp}
            disabled={!restaurant.phone}
          >
            <Phone className="w-4 h-4 mr-2" />
            WhatsApp
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleMail}
            disabled={!restaurant.email}
          >
            <Mail className="w-4 h-4 mr-2" />
            Mail
          </Button>
          <Button variant="outline" size="sm" onClick={handleShare}>
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      </div>
    </div>
  );
};

