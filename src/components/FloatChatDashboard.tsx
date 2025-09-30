import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  TrendingUp, 
  TrendingDown, 
  Thermometer, 
  Waves, 
  Fish, 
  MapPin,
  Calendar,
  Zap,
  Eye,
  Download
} from "lucide-react";

export function FloatChatDashboard() {
  const [selectedDataset, setSelectedDataset] = useState("temperature");

  const oceanMetrics = [
    {
      title: "Global Ocean Temperature",
      value: "17.2°C",
      change: "+0.3°C",
      trend: "up",
      icon: Thermometer,
      color: "coral"
    },
    {
      title: "Sea Level Rise",
      value: "3.4mm/year",
      change: "+0.1mm/year",
      trend: "up",
      icon: Waves,
      color: "ocean"
    },
    {
      title: "Marine Biodiversity Index",
      value: "78.5%",
      change: "-2.1%",
      trend: "down",
      icon: Fish,
      color: "seafoam"
    },
    {
      title: "Active Monitoring Stations",
      value: "1,247",
      change: "+23",
      trend: "up",
      icon: MapPin,
      color: "primary"
    }
  ];

  const recentUpdates = [
    {
      region: "North Atlantic",
      temperature: "12.8°C",
      trend: "stable",
      timestamp: "2 hours ago"
    },
    {
      region: "Pacific Equatorial",
      temperature: "28.1°C", 
      trend: "rising",
      timestamp: "4 hours ago"
    },
    {
      region: "Arctic Ocean",
      temperature: "-1.2°C",
      trend: "rising",
      timestamp: "6 hours ago"
    },
    {
      region: "Mediterranean Sea",
      temperature: "19.4°C",
      trend: "falling",
      timestamp: "8 hours ago"
    }
  ];

  return (
    <section id="dashboard" className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-primary mb-4">
            Ocean Data Dashboard
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time ocean monitoring with beautiful, interactive visualizations. 
            Explore data from around the globe with just a click.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {oceanMetrics.map((metric, index) => (
            <Card key={index} className="shadow-ocean hover:shadow-wave transition-wave group">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    metric.color === 'coral' ? 'coral-gradient' :
                    metric.color === 'ocean' ? 'ocean-gradient' :
                    metric.color === 'seafoam' ? 'seafoam-gradient' :
                    'bg-primary'
                  }`}>
                    <metric.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className={`flex items-center gap-1 text-sm ${
                    metric.trend === 'up' ? 'text-coral-500' : 'text-blue-500'
                  }`}>
                    {metric.trend === 'up' ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                    {metric.change}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-primary mb-1">{metric.value}</h3>
                <p className="text-sm text-muted-foreground">{metric.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Interactive Data Explorer */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Chart Area */}
          <div className="lg:col-span-2">
            <Card className="shadow-wave">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Ocean Data Visualization</span>
                  <div className="flex gap-2">
                    <Button variant="wave" size="sm">
                      <Eye className="w-4 h-4" />
                      View Details
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4" />
                      Export
                    </Button>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={selectedDataset} onValueChange={setSelectedDataset}>
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="temperature">Temperature</TabsTrigger>
                    <TabsTrigger value="salinity">Salinity</TabsTrigger>
                    <TabsTrigger value="currents">Currents</TabsTrigger>
                    <TabsTrigger value="biodiversity">Marine Life</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="temperature" className="mt-6">
                    <div className="h-64 ocean-gradient rounded-lg flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 opacity-20">
                        <div className="absolute w-32 h-32 rounded-full bg-white/20 animate-bubble top-4 left-8"></div>
                        <div className="absolute w-24 h-24 rounded-full bg-white/15 animate-bubble top-12 right-12" style={{ animationDelay: '2s' }}></div>
                        <div className="absolute w-20 h-20 rounded-full bg-white/10 animate-bubble bottom-8 left-1/3" style={{ animationDelay: '4s' }}></div>
                      </div>
                      <div className="text-center text-white z-10">
                        <Thermometer className="w-16 h-16 mx-auto mb-4 animate-wave" />
                        <h3 className="text-2xl font-bold mb-2">Global Ocean Temperature</h3>
                        <p className="opacity-90">Interactive temperature map coming soon!</p>
                        <Button variant="bubble" className="mt-4">
                          <Zap className="w-4 h-4" />
                          Explore Interactive Map
                        </Button>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="salinity" className="mt-6">
                    <div className="h-64 seafoam-gradient rounded-lg flex items-center justify-center">
                      <div className="text-center text-primary">
                        <Waves className="w-16 h-16 mx-auto mb-4 animate-wave" />
                        <h3 className="text-2xl font-bold mb-2">Ocean Salinity Levels</h3>
                        <p className="opacity-80">Salinity data visualization</p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="currents" className="mt-6">
                    <div className="h-64 depth-gradient rounded-lg flex items-center justify-center">
                      <div className="text-center text-white">
                        <Waves className="w-16 h-16 mx-auto mb-4 animate-wave" />
                        <h3 className="text-2xl font-bold mb-2">Ocean Currents</h3>
                        <p className="opacity-90">Current flow visualization</p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="biodiversity" className="mt-6">
                    <div className="h-64 coral-gradient rounded-lg flex items-center justify-center">
                      <div className="text-center text-white">
                        <Fish className="w-16 h-16 mx-auto mb-4 animate-wave" />
                        <h3 className="text-2xl font-bold mb-2">Marine Biodiversity</h3>
                        <p className="opacity-90">Species distribution data</p>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Real-time Updates */}
            <Card className="shadow-ocean">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Recent Updates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {recentUpdates.map((update, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg pearl-gradient">
                    <div>
                      <p className="font-medium text-sm">{update.region}</p>
                      <p className="text-xs text-muted-foreground">{update.timestamp}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-primary">{update.temperature}</p>
                      <div className={`flex items-center gap-1 text-xs ${
                        update.trend === 'rising' ? 'text-coral-500' : 
                        update.trend === 'falling' ? 'text-blue-500' : 'text-muted-foreground'
                      }`}>
                        {update.trend === 'rising' ? <TrendingUp className="w-3 h-3" /> : 
                         update.trend === 'falling' ? <TrendingDown className="w-3 h-3" /> : null}
                        {update.trend}
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Data Quality Score */}
            <Card className="shadow-ocean">
              <CardHeader>
                <CardTitle>Data Quality Score</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Temperature Data</span>
                      <span className="text-sm font-medium">94%</span>
                    </div>
                    <Progress value={94} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Salinity Data</span>
                      <span className="text-sm font-medium">87%</span>
                    </div>
                    <Progress value={87} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm">Current Data</span>
                      <span className="text-sm font-medium">91%</span>
                    </div>
                    <Progress value={91} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-ocean">
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="ocean" className="w-full justify-start">
                  <Download className="w-4 h-4" />
                  Download Dataset
                </Button>
                <Button variant="seafoam" className="w-full justify-start">
                  <Eye className="w-4 h-4" />
                  Create Custom View
                </Button>
                <Button variant="wave" className="w-full justify-start">
                  <Zap className="w-4 h-4" />
                  Set Data Alerts
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}