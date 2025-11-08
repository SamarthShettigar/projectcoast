import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Bird } from "lucide-react";

interface BiodiversityChartProps {
  dataSource: string;
  dateRange: number[];
}

// Mock biodiversity data
const biodiversityData = [
  { species: "Seabirds", baseline: 1200, current: 850, threat: "High" },
  { species: "Marine Plants", baseline: 3500, current: 2100, threat: "Critical" },
  { species: "Coastal Fish", baseline: 2800, current: 2200, threat: "Moderate" },
  { species: "Invertebrates", baseline: 5000, current: 3800, threat: "Moderate" },
  { species: "Mammals", baseline: 450, current: 380, threat: "High" },
];

export const BiodiversityChart = ({ dataSource, dateRange }: BiodiversityChartProps) => {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Bird className="h-5 w-5 text-secondary" />
          <CardTitle>Biodiversity Impact</CardTitle>
        </div>
        <CardDescription>
          Species population changes in affected coastal regions ({dataSource})
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={biodiversityData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis 
              dataKey="species" 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 11 }}
              angle={-15}
              textAnchor="end"
              height={60}
            />
            <YAxis 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              label={{ value: 'Population Count', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Bar 
              dataKey="baseline" 
              fill="hsl(var(--secondary))" 
              name="Baseline Population"
              radius={[4, 4, 0, 0]}
            />
            <Bar 
              dataKey="current" 
              fill="hsl(var(--primary))" 
              name="Current Population"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
        
        {/* Threat Level Indicators */}
        <div className="mt-4 pt-4 border-t">
          <p className="text-sm font-medium mb-2">Threat Levels:</p>
          <div className="flex flex-wrap gap-2">
            {biodiversityData.map((item) => (
              <span
                key={item.species}
                className={`text-xs px-2 py-1 rounded-full ${
                  item.threat === "Critical"
                    ? "bg-destructive/20 text-destructive"
                    : item.threat === "High"
                    ? "bg-orange-500/20 text-orange-700 dark:text-orange-400"
                    : "bg-yellow-500/20 text-yellow-700 dark:text-yellow-400"
                }`}
              >
                {item.species}: {item.threat}
              </span>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
