import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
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
  Download,
  Filter,
  RefreshCw,
  Globe,
  BarChart3,
  Activity
} from "lucide-react";

interface DataPoint {
  id: string;
  region: string;
  temperature: number;
  salinity: number;
  ph: number;
  oxygen: number;
  trend: "up" | "down" | "stable";
  status: "healthy" | "warning" | "critical";
  lastUpdate: string;
}

export function DataExplorer() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [timeRange, setTimeRange] = useState("24h");
  const [dataType, setDataType] = useState("temperature");

  const dataPoints: DataPoint[] = [
    {
      id: "1",
      region: "North Atlantic",
      temperature: 12.8,
      salinity: 35.2,
      ph: 8.1,
      oxygen: 6.2,
      trend: "up",
      status: "healthy",
      lastUpdate: "2 min ago"
    },
    {
      id: "2", 
      region: "Pacific Equatorial",
      temperature: 28.1,
      salinity: 34.8,
      ph: 8.0,
      oxygen: 5.8,
      trend: "up",
      status: "warning",
      lastUpdate: "5 min ago"
    },
    {
      id: "3",
      region: "Arctic Ocean",
      temperature: -1.2,
      salinity: 32.1,
      ph: 8.2,
      oxygen: 7.1,
      trend: "up",
      status: "critical",
      lastUpdate: "1 min ago"
    },
    {
      id: "4",
      region: "Mediterranean Sea",
      temperature: 19.4,
      salinity: 38.5,
      ph: 8.1,
      oxygen: 6.5,
      trend: "down",
      status: "healthy",
      lastUpdate: "3 min ago"
    },
    {
      id: "5",
      region: "Indian Ocean",
      temperature: 24.6,
      salinity: 35.0,
      ph: 8.0,
      oxygen: 6.0,
      trend: "stable",
      status: "healthy",
      lastUpdate: "4 min ago"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "healthy": return "bg-green-500";
      case "warning": return "bg-yellow-500";
      case "critical": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case "up": return <TrendingUp className="w-4 h-4 text-red-500" />;
      case "down": return <TrendingDown className="w-4 h-4 text-blue-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const selectedData = selectedRegion 
    ? dataPoints.find(point => point.region === selectedRegion)
    : null;

  return (
    <section id="explorer" className="py-24 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-32 h-32 bg-blue-500/30 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-32 w-24 h-24 bg-cyan-500/30 rounded-full animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute bottom-32 left-1/3 w-40 h-40 bg-indigo-500/30 rounded-full animate-pulse" style={{ animationDelay: '4s' }}></div>
        <div className="absolute bottom-20 right-20 w-28 h-28 bg-teal-500/30 rounded-full animate-pulse" style={{ animationDelay: '6s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 max-w-7xl relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Ocean Data Explorer
          </h2>
          <p className="text-lg text-white/80 max-w-3xl mx-auto mb-8">
            Real-time ocean monitoring with comprehensive data visualization. 
            Explore temperature, salinity, pH, and oxygen levels across global marine environments.
          </p>
          
          {/* Controls */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Tabs value={timeRange} onValueChange={setTimeRange}>
              <TabsList className="bg-white/10 border-white/20 backdrop-blur-sm">
                <TabsTrigger 
                  value="24h" 
                  className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white hover:bg-white/10 transition-all"
                >
                  24h
                </TabsTrigger>
                <TabsTrigger 
                  value="7d" 
                  className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white hover:bg-white/10 transition-all"
                >
                  7d
                </TabsTrigger>
                <TabsTrigger 
                  value="30d" 
                  className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white hover:bg-white/10 transition-all"
                >
                  30d
                </TabsTrigger>
                <TabsTrigger 
                  value="1y" 
                  className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white hover:bg-white/10 transition-all"
                >
                  1y
                </TabsTrigger>
              </TabsList>
            </Tabs>
            
            <Button 
              variant="outline" 
              className="border-blue-400/50 text-blue-200 bg-blue-900/30 hover:bg-blue-800/40 hover:border-blue-300/60 hover:text-blue-100 transition-all backdrop-blur-sm"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </Button>
            
            <Button 
              variant="outline" 
              className="border-blue-400/50 text-blue-200 bg-blue-900/30 hover:bg-blue-800/40 hover:border-blue-300/60 hover:text-blue-100 transition-all backdrop-blur-sm"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Data Visualization */}
          <div className="lg:col-span-2">
            <Card className="border-white/20 bg-white/5 backdrop-blur-xl">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-white flex items-center gap-3">
                    <Globe className="w-6 h-6" />
                    Global Ocean Monitoring
                  </CardTitle>
                  <div className="flex gap-2">
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-blue-400/50 text-blue-200 bg-blue-900/30 hover:bg-blue-800/40 hover:border-blue-300/60 hover:text-blue-100 transition-all backdrop-blur-sm"
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      Full Screen
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="border-blue-400/50 text-blue-200 bg-blue-900/30 hover:bg-blue-800/40 hover:border-blue-300/60 hover:text-blue-100 transition-all backdrop-blur-sm"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs value={dataType} onValueChange={setDataType}>
                  <TabsList className="grid w-full grid-cols-4 bg-white/10 border-white/20 mb-6 backdrop-blur-sm">
                    <TabsTrigger 
                      value="temperature" 
                      className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white hover:bg-white/10 transition-all"
                    >
                      <Thermometer className="w-4 h-4 mr-2" />
                      Temperature
                    </TabsTrigger>
                    <TabsTrigger 
                      value="salinity" 
                      className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white hover:bg-white/10 transition-all"
                    >
                      <Waves className="w-4 h-4 mr-2" />
                      Salinity
                    </TabsTrigger>
                    <TabsTrigger 
                      value="ph" 
                      className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white hover:bg-white/10 transition-all"
                    >
                      <BarChart3 className="w-4 h-4 mr-2" />
                      pH
                    </TabsTrigger>
                    <TabsTrigger 
                      value="oxygen" 
                      className="text-white data-[state=active]:bg-white/20 data-[state=active]:text-white hover:bg-white/10 transition-all"
                    >
                      <Activity className="w-4 h-4 mr-2" />
                      Oxygen
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="temperature" className="mt-6">
                    <div className="h-80 bg-gradient-to-br from-blue-600/20 to-blue-800/20 rounded-lg border border-white/10 p-6">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 h-full">
                        {dataPoints.map((point) => (
                          <div
                            key={point.id}
                            className={`p-4 rounded-lg border cursor-pointer transition-all hover:scale-105 ${
                              selectedRegion === point.region 
                                ? 'border-blue-400 bg-blue-500/20' 
                                : 'border-white/20 bg-white/5'
                            }`}
                            onClick={() => setSelectedRegion(point.region)}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-white font-medium text-sm">{point.region}</h4>
                              <div className={`w-3 h-3 rounded-full ${getStatusColor(point.status)}`} />
                            </div>
                            <div className="text-2xl font-bold text-white mb-1">
                              {point.temperature}°C
                            </div>
                            <div className="flex items-center gap-1 text-xs text-white/70">
                              {getTrendIcon(point.trend)}
                              <span>{point.trend}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="salinity" className="mt-6">
                    <div className="h-80 bg-gradient-to-br from-cyan-600/20 to-cyan-800/20 rounded-lg border border-white/10 p-6">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 h-full">
                        {dataPoints.map((point) => (
                          <div
                            key={point.id}
                            className={`p-4 rounded-lg border cursor-pointer transition-all hover:scale-105 ${
                              selectedRegion === point.region 
                                ? 'border-cyan-400 bg-cyan-500/20' 
                                : 'border-white/20 bg-white/5'
                            }`}
                            onClick={() => setSelectedRegion(point.region)}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-white font-medium text-sm">{point.region}</h4>
                              <div className={`w-3 h-3 rounded-full ${getStatusColor(point.status)}`} />
                            </div>
                            <div className="text-2xl font-bold text-white mb-1">
                              {point.salinity}‰
                            </div>
                            <div className="flex items-center gap-1 text-xs text-white/70">
                              {getTrendIcon(point.trend)}
                              <span>{point.trend}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="ph" className="mt-6">
                    <div className="h-80 bg-gradient-to-br from-green-600/20 to-green-800/20 rounded-lg border border-white/10 p-6">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 h-full">
                        {dataPoints.map((point) => (
                          <div
                            key={point.id}
                            className={`p-4 rounded-lg border cursor-pointer transition-all hover:scale-105 ${
                              selectedRegion === point.region 
                                ? 'border-green-400 bg-green-500/20' 
                                : 'border-white/20 bg-white/5'
                            }`}
                            onClick={() => setSelectedRegion(point.region)}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-white font-medium text-sm">{point.region}</h4>
                              <div className={`w-3 h-3 rounded-full ${getStatusColor(point.status)}`} />
                            </div>
                            <div className="text-2xl font-bold text-white mb-1">
                              {point.ph}
                            </div>
                            <div className="flex items-center gap-1 text-xs text-white/70">
                              {getTrendIcon(point.trend)}
                              <span>{point.trend}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="oxygen" className="mt-6">
                    <div className="h-80 bg-gradient-to-br from-purple-600/20 to-purple-800/20 rounded-lg border border-white/10 p-6">
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 h-full">
                        {dataPoints.map((point) => (
                          <div
                            key={point.id}
                            className={`p-4 rounded-lg border cursor-pointer transition-all hover:scale-105 ${
                              selectedRegion === point.region 
                                ? 'border-purple-400 bg-purple-500/20' 
                                : 'border-white/20 bg-white/5'
                            }`}
                            onClick={() => setSelectedRegion(point.region)}
                          >
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="text-white font-medium text-sm">{point.region}</h4>
                              <div className={`w-3 h-3 rounded-full ${getStatusColor(point.status)}`} />
                            </div>
                            <div className="text-2xl font-bold text-white mb-1">
                              {point.oxygen} mg/L
                            </div>
                            <div className="flex items-center gap-1 text-xs text-white/70">
                              {getTrendIcon(point.trend)}
                              <span>{point.trend}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Selected Region Details */}
            {selectedData && (
              <Card className="border-white/20 bg-white/5 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    {selectedData.region}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 rounded-lg bg-white/5">
                      <div className="text-2xl font-bold text-white">{selectedData.temperature}°C</div>
                      <div className="text-xs text-white/70">Temperature</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-white/5">
                      <div className="text-2xl font-bold text-white">{selectedData.salinity}‰</div>
                      <div className="text-xs text-white/70">Salinity</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-white/5">
                      <div className="text-2xl font-bold text-white">{selectedData.ph}</div>
                      <div className="text-xs text-white/70">pH Level</div>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-white/5">
                      <div className="text-2xl font-bold text-white">{selectedData.oxygen} mg/L</div>
                      <div className="text-xs text-white/70">Oxygen</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <Badge 
                      variant="outline" 
                      className={`border-white/20 ${
                        selectedData.status === 'healthy' ? 'text-green-400' :
                        selectedData.status === 'warning' ? 'text-yellow-400' : 'text-red-400'
                      }`}
                    >
                      {selectedData.status}
                    </Badge>
                    <span className="text-xs text-white/70">Updated {selectedData.lastUpdate}</span>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Real-time Updates */}
            <Card className="border-white/20 bg-white/5 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  Live Updates
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {dataPoints.slice(0, 4).map((point) => (
                  <div key={point.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                    <div>
                      <p className="text-white font-medium text-sm">{point.region}</p>
                      <p className="text-xs text-white/70">{point.lastUpdate}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">{point.temperature}°C</p>
                      <div className="flex items-center gap-1">
                        {getTrendIcon(point.trend)}
                        <div className={`w-2 h-2 rounded-full ${getStatusColor(point.status)}`} />
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Data Quality */}
            <Card className="border-white/20 bg-white/5 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white">Data Quality</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white/80">Temperature</span>
                    <span className="text-sm font-medium text-white">96%</span>
                  </div>
                  <Progress value={96} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white/80">Salinity</span>
                    <span className="text-sm font-medium text-white">89%</span>
                  </div>
                  <Progress value={89} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white/80">pH Levels</span>
                    <span className="text-sm font-medium text-white">92%</span>
                  </div>
                  <Progress value={92} className="h-2" />
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-white/80">Oxygen</span>
                    <span className="text-sm font-medium text-white">94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="border-white/20 bg-white/5 backdrop-blur-xl">
              <CardHeader>
                <CardTitle className="text-white">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-blue-400/50 text-blue-200 bg-blue-900/30 hover:bg-blue-800/40 hover:border-blue-300/60 hover:text-blue-100 transition-all backdrop-blur-sm"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-blue-400/50 text-blue-200 bg-blue-900/30 hover:bg-blue-800/40 hover:border-blue-300/60 hover:text-blue-100 transition-all backdrop-blur-sm"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Create Alert
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start border-blue-400/50 text-blue-200 bg-blue-900/30 hover:bg-blue-800/40 hover:border-blue-300/60 hover:text-blue-100 transition-all backdrop-blur-sm"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Generate Report
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
