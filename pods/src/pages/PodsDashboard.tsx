import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Sidebar } from "@/components/Sidebar";
import { FiltersBar } from "@/components/FiltersBar";
import { PodCard } from "@/components/PodCard";
import { getPods, Pod } from "@/lib/api";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function PodsDashboard() {
  const [month, setMonth] = useState<string>(defaultMonth());
  const [week, setWeek] = useState<string>("W1");

  const { data, isLoading, isError, refetch } = useQuery({
    queryKey: ["pods", month, week],
    queryFn: () => getPods({ month, week }),
  });

  const pods = data ?? [];
  const activeTab = pods[0]?.id ?? "";

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900">Pods Overview</h1>
          </div>
        </header>

        {/* Content */}
        <div className="p-6 space-y-6">
          <FiltersBar
            month={month}
            week={week}
            onChangeMonth={(m) => setMonth(m)}
            onChangeWeek={(w) => setWeek(w)}
            onRefresh={() => refetch()}
          />

          {isLoading && (
            <div className="text-gray-600">Loading pods...</div>
          )}
          {isError && (
            <div className="text-red-600">Failed to load pods. Showing any cached or mock data if available.</div>
          )}

          {!isLoading && pods.length === 0 && (
            <div className="text-gray-600">No pods found.</div>
          )}

          {pods.length > 0 && (
            <Tabs defaultValue={activeTab} className="w-full">
              <TabsList className="w-full flex flex-wrap justify-start overflow-x-auto">
                {pods.map((pod) => (
                  <TabsTrigger key={pod.id} value={pod.id} className="mr-2 mb-2">
                    {pod.name}
                  </TabsTrigger>
                ))}
              </TabsList>

              {pods.map((pod) => (
                <TabsContent key={pod.id} value={pod.id} className="mt-4">
                  <PodCard pod={pod} month={month} week={week} />
                </TabsContent>
              ))}
            </Tabs>
          )}
        </div>
      </main>
    </div>
  );
}

function defaultMonth() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  return `${y}-${m}`; // YYYY-MM
}
