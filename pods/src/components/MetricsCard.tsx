
import { TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface MetricsCardProps {
  title: string;
  value: string;
  subtitle: string;
  trend: "up" | "down";
  trendValue: string;
  color: "blue" | "red" | "green";
}

export function MetricsCard({ title, value, subtitle, trend, trendValue, color }: MetricsCardProps) {
  const colorClasses = {
    blue: "border-blue-200 bg-blue-50",
    red: "border-red-200 bg-red-50", 
    green: "border-green-200 bg-green-50"
  };

  const textColorClasses = {
    blue: "text-blue-700",
    red: "text-red-700",
    green: "text-green-700"
  };

  return (
    <div className={cn("p-4 rounded-lg border-2", colorClasses[color])}>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-600">{title}</span>
        <div className={cn("w-2 h-2 rounded-full", color === "blue" ? "bg-blue-500" : color === "red" ? "bg-red-500" : "bg-green-500")} />
      </div>
      
      <div className="flex items-baseline space-x-2">
        <span className={cn("text-2xl font-bold", textColorClasses[color])}>{value}</span>
        <span className="text-sm text-gray-500">/ {subtitle}</span>
      </div>
      
      <div className="flex items-center mt-2">
        {trend === "up" ? (
          <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
        ) : (
          <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
        )}
        <span className={cn("text-xs font-medium", trend === "up" ? "text-green-600" : "text-red-600")}>
          {trendValue}
        </span>
      </div>
    </div>
  );
}
