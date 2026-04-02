import { Card, CardContent } from "@/components/ui/card";
import { type LucideIcon } from "lucide-react";
import { fmt } from "@/data/fields";

interface Props {
  label: string;
  value: number;
  unit: string;
  sub?: string;
  icon: LucideIcon;
}

export function StatCard({ label, value, unit, sub, icon: Icon }: Props) {
  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              {label}
            </p>
            <p className="mt-1 text-2xl font-bold">
              {fmt(value)}
              <span className="text-sm font-normal text-muted-foreground ml-1">{unit}</span>
            </p>
            {sub && <p className="mt-1 text-xs text-muted-foreground">{sub}</p>}
          </div>
          <div className="p-2 bg-primary/10 rounded-lg">
            <Icon className="w-5 h-5 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
