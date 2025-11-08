import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from "recharts";
import { TrendingDown } from "lucide-react";

interface ErosionChartProps {
  dataSource: string;
  dateRange: number[];
}

// Mock data for demonstration
const generateMockData = (start: number, end: number) => {
  const data = [];
  for (let year = start; year <= end; year++) {
    data.push({
      year,
      erosionRate: 2 + Math.random() * 3 + (year - start) * 0.15,
      seaLevel: 1 + (year - start) * 0.3 + Math.random() * 0.5,
      stormFrequency: 5 + Math.random() * 10,
    });
  }
  return data;
};

export const ErosionChart = ({ dataSource, dateRange }: ErosionChartProps) => {
  const data = generateMockData(dateRange[0], dateRange[1]);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex items-center gap-2">
          <TrendingDown className="h-5 w-5 text-destructive" />
          <CardTitle>Coastal Erosion Trends</CardTitle>
        </div>
        <CardDescription>
          Historical erosion rates and sea level changes ({dataSource})
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="erosionGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--destructive))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--destructive))" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="seaLevelGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
            <XAxis 
              dataKey="year" 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
            />
            <YAxis 
              className="text-xs"
              tick={{ fill: 'hsl(var(--muted-foreground))' }}
              label={{ value: 'Meters', angle: -90, position: 'insideLeft' }}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px'
              }}
            />
            <Legend />
            <Area
              type="monotone"
              dataKey="erosionRate"
              stroke="hsl(var(--destructive))"
              fill="url(#erosionGradient)"
              name="Erosion Rate (m/year)"
            />
            <Area
              type="monotone"
              dataKey="seaLevel"
              stroke="hsl(var(--primary))"
              fill="url(#seaLevelGradient)"
              name="Sea Level Rise (m)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
