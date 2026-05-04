import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  type: "appointments" | "pending" | "cancelled";
  count: number;
  label: string;
  icon: LucideIcon;
}

const StatCard = ({ count, label, icon: Icon, type }: StatCardProps) => {
  return (
    <div
      className={cn("stat-card", {
        "bg-appointments": type === "appointments",
        "bg-pending": type === "pending",
        "bg-cancelled": type === "cancelled",
      })}
    >
      <div className="flex items-center gap-4">
        <Icon className="h-8 w-8 text-white" />
        <h2 className="text-32-bold text-white">{count}</h2>
      </div>
      <p className="text-14-regular text-white/80">{label}</p>
    </div>
  );
};

export default StatCard;
