import { Badge } from "@/components/ui/badge";
import { Thermometer, Sparkles, Apple, Brain, Pill, Moon, Syringe } from "lucide-react";

interface HealthCategoriesProps {
  onSelect: (category: string) => void;
}

const categories = [
  { name: "Fever", icon: Thermometer },
  { name: "Skin", icon: Sparkles },
  { name: "Diet", icon: Apple },
  { name: "Stress", icon: Brain },
  { name: "Pain", icon: Pill },
  { name: "Sleep", icon: Moon },
  { name: "Medicine", icon: Syringe },
];

export function HealthCategories({ onSelect }: HealthCategoriesProps) {
  return (
    <div className="flex flex-wrap gap-2 p-4">
      {categories.map((category) => {
        const Icon = category.icon;
        return (
          <Badge
            key={category.name}
            variant="secondary"
            className="cursor-pointer hover-elevate active-elevate-2 px-4 py-2 text-sm transition-all duration-200"
            onClick={() => onSelect(`I have a question about ${category.name.toLowerCase()}`)}
            data-testid={`chip-category-${category.name.toLowerCase()}`}
          >
            <Icon className="w-4 h-4 mr-1.5" />
            {category.name}
          </Badge>
        );
      })}
    </div>
  );
}
