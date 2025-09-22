import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function FiltersBar({
  month,
  week,
  onChangeMonth,
  onChangeWeek,
  onRefresh,
}: {
  month: string;
  week: string;
  onChangeMonth: (m: string) => void;
  onChangeWeek: (w: string) => void;
  onRefresh?: () => void;
}) {
  const weeks = ["W1", "W2", "W3", "W4", "W5"];

  return (
    <div className="w-full bg-white border border-gray-200 rounded-lg p-4 flex flex-wrap items-center gap-4">
      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-600">Month</label>
        <input
          type="month"
          className="border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={month}
          onChange={(e) => onChangeMonth(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-2">
        <label className="text-sm text-gray-600">Week</label>
        <Select value={week} onValueChange={onChangeWeek}>
          <SelectTrigger className="w-[120px]">
            <SelectValue placeholder="Select week" />
          </SelectTrigger>
          <SelectContent>
            {weeks.map((w) => (
              <SelectItem key={w} value={w}>{w}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="ml-auto">
        <Button variant="default" onClick={onRefresh}>Refresh</Button>
      </div>
    </div>
  );
}
