import { Card, CardContent } from "@/components/ui/card";
import { fmt, type MetricField } from "@/data/fields";

interface Props {
  field: MetricField;
  value: number;
  rank: number;
  typeRank: number;
  typeAvg: number;
  typeName: string;
}

export function MetricTile({ field, value, rank, typeRank, typeAvg, typeName }: Props) {
  const ratio = typeAvg > 0 ? Math.round((value / typeAvg) * 100) : 0;
  const color = ratio > 200 ? "text-success" : ratio < 50 ? "text-destructive" : "";

  return (
    <Card>
      <CardContent className="p-4">
        <p className="text-xs text-muted-foreground mb-1">{field.label}</p>
        <p className={`text-xl font-bold ${color}`}>
          {fmt(value)}
          <span className="text-xs font-normal text-muted-foreground ml-1">{field.unit}</span>
        </p>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="text-muted-foreground">全国 {rank}位</span>
          <span className="text-muted-foreground">{typeName}内 {typeRank}位</span>
        </div>
        <div className="mt-1.5 w-full bg-secondary rounded-full h-1.5">
          <div
            className="bg-primary h-1.5 rounded-full transition-all"
            style={{ width: `${Math.min(ratio, 100)}%` }}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1">{typeName}平均の{ratio}%</p>
      </CardContent>
    </Card>
  );
}
