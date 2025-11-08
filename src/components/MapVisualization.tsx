import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Layers } from "lucide-react";
import { useEffect, useRef } from "react";

interface MapVisualizationProps {
  dataSource: string;
  dateRange: number[];
}

export const MapVisualization = ({ dataSource, dateRange }: MapVisualizationProps) => {
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // This is where Leaflet map initialization would happen
    // For now, we'll use a placeholder with coastal imagery
    console.log("Map initialized with:", { dataSource, dateRange });
  }, [dataSource, dateRange]);

  return (
    <Card className="shadow-lg overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary/10 to-secondary/10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            <CardTitle>Interactive Coastline Map</CardTitle>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Layers className="h-4 w-4" />
            <span>{dataSource} Data</span>
          </div>
        </div>
        <CardDescription>
          Erosion intensity and biodiversity impact zones
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div 
          ref={mapRef}
          className="w-full h-[500px] bg-gradient-to-br from-blue-100 via-teal-50 to-amber-50 relative"
          style={{
            backgroundImage: `
              linear-gradient(135deg, 
                hsl(var(--ocean-light) / 0.3) 0%, 
                hsl(var(--secondary) / 0.2) 50%, 
                hsl(var(--sand) / 0.3) 100%
              )
            `
          }}
        >
          {/* Placeholder for Leaflet Map */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-2 bg-card/90 backdrop-blur-sm p-8 rounded-lg shadow-lg">
              <MapPin className="h-12 w-12 text-primary mx-auto mb-4" />
              <p className="text-lg font-semibold">Interactive Map View</p>
              <p className="text-sm text-muted-foreground max-w-md">
                This area will display an interactive Leaflet map with coastal erosion data overlays,
                biodiversity markers, and real-time satellite imagery from {dataSource}.
              </p>
              <p className="text-xs text-muted-foreground mt-4">
                Date Range: {dateRange[0]} - {dateRange[1]}
              </p>
            </div>
          </div>
          
          {/* Map Legend Overlay */}
          <div className="absolute bottom-4 left-4 bg-card/95 backdrop-blur-sm p-4 rounded-lg shadow-lg max-w-xs">
            <h4 className="font-semibold mb-2 text-sm">Erosion Intensity</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span>High Risk (5+ m/year)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-orange-400 rounded"></div>
                <span>Moderate (2-5 m/year)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                <span>Low (0-2 m/year)</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-green-500 rounded"></div>
                <span>Stable</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
