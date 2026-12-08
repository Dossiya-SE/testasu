import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

const evaluation = [
  { title: "Energy availability", measures: "Daily delivered energy, lamp runtime, storage autonomy and uptime." },
  { title: "Learning outcomes", measures: "Baseline and follow-up STEM assessments, study hours and comparison-group outcomes." },
  { title: "Participation", measures: "Verified enrollment, active use, retention and missing follow-up data." },
  { title: "Operational sustainability", measures: "Maintenance, replacement frequency and cost per active learner." },
]

export function ImpactMetrics() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Proposed impact evaluation</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Field outcomes are not verified in this repository. The 1,000-student target is a goal, not an achieved count.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {evaluation.map((item) => (
            <Card key={item.title}>
              <CardHeader><CardTitle>{item.title}</CardTitle></CardHeader>
              <CardContent><p className="text-muted-foreground">{item.measures}</p></CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
