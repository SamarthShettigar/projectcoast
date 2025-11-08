import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Waves, TrendingDown, Globe, Fish, AlertTriangle, BarChart3, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Waves className="h-6 w-6 text-primary" />
              <span className="font-bold text-xl">Coastal Erosion Insights</span>
            </div>
            <nav className="flex gap-6">
              <a href="/" className="text-foreground font-medium">
                Overview
              </a>
              <a href="/dashboard" className="text-muted-foreground hover:text-foreground transition-colors">
                Dashboard
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            background: 'var(--gradient-ocean)',
          }}
        />
        <div className="container mx-auto px-4 py-20 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent animate-fade-in">
              Understanding Coastal Erosion
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Explore real-time satellite data, biodiversity impacts, and climate trends 
              affecting our world's coastlines.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={() => navigate("/dashboard")}
                className="gap-2 shadow-lg"
              >
                Explore Data Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="gap-2"
              >
                <Globe className="h-4 w-4" />
                View Global Impact
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What is Coastal Erosion */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6 text-center">What is Coastal Erosion?</h2>
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Coastal erosion is the gradual wearing away of land and removal of beach or dune sediments 
                  by wave action, tidal currents, wave currents, or drainage. This natural process is 
                  accelerated by climate change, rising sea levels, and increased storm intensity.
                </p>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <TrendingDown className="h-5 w-5 text-destructive" />
                      Primary Causes
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Rising sea levels due to global warming</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Increased frequency and intensity of storms</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Human coastal development and infrastructure</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Loss of natural barriers like mangroves and coral reefs</span>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg flex items-center gap-2">
                      <AlertTriangle className="h-5 w-5 text-accent" />
                      Global Impact
                    </h3>
                    <ul className="space-y-2 text-muted-foreground">
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Loss of coastal habitats and biodiversity</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Displacement of coastal communities</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Economic losses from damaged infrastructure</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>Contamination of freshwater sources</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-12 text-center">Impact by the Numbers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">24,000 km</div>
                <p className="text-sm text-muted-foreground">Coastline at high risk globally</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/10 mb-4">
                  <TrendingDown className="h-6 w-6 text-secondary" />
                </div>
                <div className="text-3xl font-bold text-secondary mb-2">3.3 mm/yr</div>
                <p className="text-sm text-muted-foreground">Average global sea level rise</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                  <Fish className="h-6 w-6 text-accent" />
                </div>
                <div className="text-3xl font-bold text-accent mb-2">35%</div>
                <p className="text-sm text-muted-foreground">Marine species decline in affected areas</p>
              </CardContent>
            </Card>

            <Card className="shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-destructive/10 mb-4">
                  <AlertTriangle className="h-6 w-6 text-destructive" />
                </div>
                <div className="text-3xl font-bold text-destructive mb-2">200M</div>
                <p className="text-sm text-muted-foreground">People at risk by 2100</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Data Sources */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Powered by Leading Data Sources</h2>
            <p className="text-muted-foreground mb-12">
              Our platform integrates real-time data from world-renowned environmental monitoring organizations
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">NASA Earthdata</h3>
                  <p className="text-sm text-muted-foreground">
                    Satellite imagery and coastline monitoring data
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <Waves className="h-12 w-12 text-secondary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">NOAA Climate Data</h3>
                  <p className="text-sm text-muted-foreground">
                    Sea level rise and historical erosion rates
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <Fish className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">GBIF Database</h3>
                  <p className="text-sm text-muted-foreground">
                    Biodiversity occurrence and species distribution
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 relative overflow-hidden">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            background: 'var(--gradient-coastal)',
          }}
        />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-3xl mx-auto text-center">
            <BarChart3 className="h-16 w-16 text-primary mx-auto mb-6" />
            <h2 className="text-4xl font-bold mb-6">Ready to Explore the Data?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Access interactive visualizations, real-time monitoring, and comprehensive 
              analysis of coastal erosion patterns worldwide.
            </p>
            <Button 
              size="lg" 
              onClick={() => navigate("/dashboard")}
              className="gap-2 shadow-lg"
            >
              Go to Dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-8 bg-card">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Waves className="h-5 w-5 text-primary" />
              <span className="font-semibold">Coastal Erosion Insights</span>
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Environmental data visualization platform • Built with React, Recharts, and Leaflet
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
