import { Pod } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

export function PodCard({ pod, month, week }: { pod: Pod; month: string; week: string }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left column: Summary & Projects */}
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg">{pod.name}</CardTitle>
                {pod.description && (
                  <p className="text-sm text-gray-500 mt-1">{pod.description}</p>
                )}
              </div>
              <Badge variant="secondary">{month} • {week}</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Major wins</h3>
              {pod.majorWins.length === 0 ? (
                <p className="text-sm text-gray-500">No wins reported.</p>
              ) : (
                <ul className="list-disc pl-5 space-y-1 text-sm text-gray-700">
                  {pod.majorWins.map((w, i) => (
                    <li key={i}>{w}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="pt-2">
              <h3 className="font-medium text-gray-900 mb-3">Projects</h3>
              <div className="space-y-4">
                {pod.projects.map((p) => (
                  <div key={p.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium text-gray-900">{p.name}</div>
                        <div className="text-xs text-gray-500">Owner: {p.owner}</div>
                      </div>
                      <StatusPill status={p.status} />
                    </div>

                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Progress</div>
                        <Progress value={p.progressPct ?? 0} />
                        <div className="text-xs text-gray-500 mt-1">{p.progressPct ?? 0}%</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Budget used</div>
                        <Progress value={p.budgetUsedPct ?? 0} />
                        <div className="text-xs text-gray-500 mt-1">{p.budgetUsedPct ?? 0}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right column: Team, Impediments, Links */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Team</CardTitle>
          </CardHeader>
          <CardContent>
            {pod.team.length === 0 ? (
              <p className="text-sm text-gray-500">No team members listed.</p>
            ) : (
              <ul className="space-y-2">
                {pod.team.map((t) => (
                  <li key={t.id} className="flex items-center justify-between">
                    <div>
                      <div className="text-sm text-gray-900">{t.name}</div>
                      <div className="text-xs text-gray-500">{t.role}</div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Impediments</CardTitle>
          </CardHeader>
          <CardContent>
            {pod.impediments.length === 0 ? (
              <p className="text-sm text-gray-500">No impediments.</p>
            ) : (
              <ul className="space-y-2">
                {pod.impediments.map((i) => (
                  <li key={i.id} className="flex items-start justify-between gap-2">
                    <div>
                      <div className="text-sm text-gray-900">{i.title}</div>
                      {i.description && (
                        <div className="text-xs text-gray-500">{i.description}</div>
                      )}
                    </div>
                    <SeverityPill severity={i.severity} />
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Useful links</CardTitle>
          </CardHeader>
          <CardContent>
            {pod.links.length === 0 ? (
              <p className="text-sm text-gray-500">No links.</p>
            ) : (
              <ul className="space-y-2">
                {pod.links.map((l) => (
                  <li key={l.id}>
                    <a className="text-sm text-blue-600 hover:underline" href={l.url} target="_blank" rel="noreferrer">
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: Pod["projects"][number]["status"] }) {
  const map: Record<string, string> = {
    on_track: "bg-green-100 text-green-800",
    at_risk: "bg-yellow-100 text-yellow-800",
    off_track: "bg-red-100 text-red-800",
  };
  const label: Record<string, string> = {
    on_track: "On track",
    at_risk: "At risk",
    off_track: "Off track",
  };
  return (
    <span className={`text-xs px-2 py-1 rounded-full ${map[status]}`}>{label[status]}</span>
  );
}

function SeverityPill({ severity }: { severity: "low" | "medium" | "high" }) {
  const map: Record<string, string> = {
    low: "bg-gray-100 text-gray-800",
    medium: "bg-yellow-100 text-yellow-800",
    high: "bg-red-100 text-red-800",
  };
  return (
    <span className={`text-xs px-2 py-1 rounded-full ${map[severity]}`}>{severity}</span>
  );
}
