import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { MapVisualization } from "@/components/MapVisualization";
import { ErosionChart } from "@/components/ErosionChart";
import { BiodiversityChart } from "@/components/BiodiversityChart";
import { Button } from "@/components/ui/button";
import { Waves, Database, Calendar, Filter } from "lucide-react";

const Dashboard = () => {
  const [dataSource, setDataSource] = useState("NOAA");
  const [dateRange, setDateRange] = useState([2010, 2025]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <a href="/" className="flex items-center gap-2">
              <Waves className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl">Coastal Erosion Insights</span>
            </a>
            <nav className="flex gap-6">
              <a href="/" className="text-muted-foreground hover:text-foreground transition-colors">
                Overview
              </a>
              <a href="/dashboard" className="text-foreground font-medium">
                Dashboard
              </a>
            </nav>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Data Dashboard
          </h1>
          <p className="text-muted-foreground text-lg">
            Explore real-time coastal erosion data and biodiversity impacts
          </p>
        </div>

        {/* Filter Panel */}
        <Card className="mb-8 shadow-lg">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-primary" />
              <CardTitle>Data Filters</CardTitle>
            </div>
            <CardDescription>
              Customize your data view by selecting sources and time ranges
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Data Source Selector */}
              <div className="space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Database className="h-4 w-4" />
                  Data Source
                </label>
                <Select value={dataSource} onValueChange={setDataSource}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="NASA">NASA Earthdata</SelectItem>
                    <SelectItem value="NOAA">NOAA Climate Data</SelectItem>
                    <SelectItem value="GBIF">GBIF Biodiversity</SelectItem>
                    <SelectItem value="ALL">All Sources</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Date Range Slider */}
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-medium flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Date Range: {dateRange[0]} - {dateRange[1]}
                </label>
                <Slider
                  min={2000}
                  max={2025}
                  step={1}
                  value={dateRange}
                  onValueChange={setDateRange}
                  className="mt-2"
                />
              </div>
            </div>

            <div className="flex justify-end mt-4">
              <Button className="gap-2">
                <Filter className="h-4 w-4" />
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Map Visualization */}
        <div className="mb-8">
          <MapVisualization dataSource={dataSource} dateRange={dateRange} />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ErosionChart dataSource={dataSource} dateRange={dateRange} />
          <BiodiversityChart dataSource={dataSource} dateRange={dateRange} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
