import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { 
  Map, 
  TrendingUp, 
  Droplets, 
  Activity,
  Globe,
  Thermometer,
  Waves,
  BarChart3,
  Download,
  Eye,
  RefreshCw,
  ExternalLink,
  AlertCircle,
  CheckCircle,
  Clock
} from "lucide-react";

interface ArgoFloat {
  id: string;
  lat: number;
  lon: number;
  temperature: number;
  salinity: number;
  pressure: number;
  lastUpdate: string;
  status: 'active' | 'inactive' | 'maintenance';
  region: string;
}

interface ArgoStats {
  totalFloats: number;
  activeFloats: number;
  dailyProfiles: number;
  avgTemperature: number;
  avgSalinity: number;
  lastDataUpdate: string;
}

export function ArgoDashboard() {
  const [floats, setFloats] = useState<ArgoFloat[]>([]);
  const [stats, setStats] = useState<ArgoStats>({
    totalFloats: 0,
    activeFloats: 0,
    dailyProfiles: 0,
    avgTemperature: 0,
    avgSalinity: 0,
    lastDataUpdate: ''
  });
  const [loading, setLoading] = useState(true);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [dataSource, setDataSource] = useState<'global' | 'indian'>('global');

  // Simulate data fetching from ARGO repositories
  useEffect(() => {
    const fetchArgoData = async () => {
      setLoading(true);
      try {
        // Simulate API call to ARGO data
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Mock data based on real ARGO statistics
        const mockFloats: ArgoFloat[] = [
          {
            id: "5903242",
            lat: 40.2,
            lon: -20.1,
            temperature: 12.8,
            salinity: 35.2,
            pressure: 1000,
            lastUpdate: "2 hours ago",
            status: 'active',
            region: 'North Atlantic'
          },
          {
            id: "5903243",
            lat: 0.5,
            lon: -140.2,
            temperature: 28.1,
            salinity: 34.8,
            pressure: 2000,
            lastUpdate: "1 hour ago",
            status: 'active',
            region: 'Pacific Equatorial'
          },
          {
            id: "5903244",
            lat: 75.1,
            lon: 0.3,
            temperature: -1.2,
            salinity: 32.1,
            pressure: 500,
            lastUpdate: "3 hours ago",
            status: 'active',
            region: 'Arctic Ocean'
          },
          {
            id: "5903245",
            lat: 35.4,
            lon: 15.2,
            temperature: 19.4,
            salinity: 38.5,
            pressure: 1500,
            lastUpdate: "4 hours ago",
            status: 'active',
            region: 'Mediterranean Sea'
          },
          {
            id: "5903246",
            lat: -20.1,
            lon: 50.3,
            temperature: 24.6,
            salinity: 35.0,
            pressure: 1800,
            lastUpdate: "1 hour ago",
            status: 'active',
            region: 'Indian Ocean'
          }
        ];

        const mockStats: ArgoStats = {
          totalFloats: 3847,
          activeFloats: 3201,
          dailyProfiles: 2100000,
          avgTemperature: 15.2,
          avgSalinity: 34.8,
          lastDataUpdate: new Date().toISOString()
        };

        setFloats(mockFloats);
        setStats(mockStats);
      } catch (error) {
        console.error('Error fetching ARGO data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArgoData();
  }, [dataSource]);

  const handleRefresh = () => {
    setLoading(true);
    // Simulate refresh
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500';
      case 'inactive': return 'bg-red-500';
      case 'maintenance': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'inactive': return <AlertCircle className="w-4 h-4 text-red-600" />;
      case 'maintenance': return <Clock className="w-4 h-4 text-yellow-600" />;
      default: return <AlertCircle className="w-4 h-4 text-gray-600" />;
    }
  };
  return (
    <section className="py-24 bg-gradient-to-br from-slate-50 to-blue-50 min-h-screen">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="mb-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-4 gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <h1 className="text-2xl lg:text-3xl font-bold text-slate-800">Global ARGO Float Network</h1>
            </div>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-blue-200 text-blue-700">
                  {dataSource === 'global' ? 'Global Repository' : 'Indian Ocean'}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setDataSource(dataSource === 'global' ? 'indian' : 'global')}
                  className="border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  Switch Source
                </Button>
              </div>
              <Button
                variant="outline"
                onClick={handleRefresh}
                disabled={loading}
                className="border-slate-300 text-slate-700 hover:bg-slate-50"
              >
                <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Loading...' : 'Refresh'}
              </Button>
            </div>
          </div>
          <p className="text-slate-600 text-lg max-w-3xl">
            Real-time ocean monitoring through autonomous profiling floats. 
            Track temperature, salinity, and pressure data from thousands of floats worldwide.
            {dataSource === 'global' ? ' Data from ftp.ifremer.fr/ifremer/argo' : ' Data from Indian Ocean ARGO Project'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Geospatial Distribution Card */}
          <div className="lg:col-span-2">
            <Card className="min-h-96 bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-slate-800 flex items-center gap-3">
                  <Map className="w-6 h-6 text-blue-600" />
                  Active Float Positions
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                {loading ? (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center">
                      <RefreshCw className="w-8 h-8 text-blue-600 animate-spin mx-auto mb-4" />
                      <p className="text-slate-600">Loading ARGO data...</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {floats.slice(0, 4).map((float) => (
                        <div
                          key={float.id}
                          className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                            selectedRegion === float.region 
                              ? 'border-blue-300 bg-blue-50' 
                              : 'border-slate-200 bg-white'
                          }`}
                          onClick={() => setSelectedRegion(float.region)}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-slate-800">{float.region}</h4>
                            {getStatusIcon(float.status)}
                          </div>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span className="text-slate-600">Temp:</span>
                              <span className="font-medium">{float.temperature}°C</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Salinity:</span>
                              <span className="font-medium">{float.salinity}‰</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-slate-600">Pressure:</span>
                              <span className="font-medium">{float.pressure} dbar</span>
                            </div>
                            <div className="text-xs text-slate-500 mt-2">
                              Updated {float.lastUpdate}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Full Map
                      </Button>
                      <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                        <Download className="w-4 h-4 mr-2" />
                        Export Data
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Temperature Profiles Card */}
          <div className="lg:col-span-1">
            <Card className="min-h-96 bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-slate-800 flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-blue-600" />
                  Temperature Profiles
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <Thermometer className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">Depth vs Temperature</h3>
                  <p className="text-slate-600 text-sm mb-4">
                    Vertical temperature profiles from surface to 2000m depth
                  </p>
                  <Button variant="outline" className="w-full border-slate-300 text-slate-700 hover:bg-slate-50">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    View Profiles
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Salinity Measurements Card */}
          <div className="lg:col-span-1">
            <Card className="min-h-96 bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg">
              <CardHeader className="pb-4">
                <CardTitle className="text-slate-800 flex items-center gap-3">
                  <Droplets className="w-5 h-5 text-blue-600" />
                  Salinity Measurements
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center justify-center h-full">
                <div className="text-center">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <Waves className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2">Salinity Distribution</h3>
                  <p className="text-slate-600 text-sm mb-4">
                    Ocean salinity profiles and spatial distribution patterns
                  </p>
                  <Button variant="outline" className="w-full border-slate-300 text-slate-700 hover:bg-slate-50">
                    <Activity className="w-4 h-4 mr-2" />
                    View Data
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
          <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-1">
                {loading ? '...' : stats.totalFloats.toLocaleString()}
              </h3>
              <p className="text-slate-600 text-sm">Total Floats</p>
              <div className="mt-2">
                <Progress value={(stats.activeFloats / stats.totalFloats) * 100} className="h-2" />
                <p className="text-xs text-slate-500 mt-1">
                  {stats.activeFloats.toLocaleString()} active
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Activity className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-1">
                {loading ? '...' : (stats.dailyProfiles / 1000000).toFixed(1) + 'M'}
              </h3>
              <p className="text-slate-600 text-sm">Daily Profiles</p>
              <div className="mt-2">
                <Badge variant="outline" className="border-green-200 text-green-700">
                  <CheckCircle className="w-3 h-3 mr-1" />
                  Live Data
                </Badge>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Thermometer className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-1">
                {loading ? '...' : stats.avgTemperature.toFixed(1) + '°C'}
              </h3>
              <p className="text-slate-600 text-sm">Avg Temperature</p>
              <div className="mt-2">
                <div className="flex items-center justify-center gap-1 text-xs text-slate-500">
                  <TrendingUp className="w-3 h-3" />
                  +0.3°C from last month
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Waves className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 mb-1">
                {loading ? '...' : stats.avgSalinity.toFixed(1) + '‰'}
              </h3>
              <p className="text-slate-600 text-sm">Avg Salinity</p>
              <div className="mt-2">
                <div className="flex items-center justify-center gap-1 text-xs text-slate-500">
                  <Activity className="w-3 h-3" />
                  Stable levels
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Control Panel */}
        <Card className="mt-8 bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg">
          <CardHeader>
            <CardTitle className="text-slate-800 flex items-center gap-3">
              <RefreshCw className="w-5 h-5 text-blue-600" />
              Data Control Panel
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Data Sources</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-blue-600" />
                      <div>
                        <p className="font-medium text-slate-800">Global ARGO Repository</p>
                        <p className="text-sm text-slate-600">ftp.ifremer.fr/ifremer/argo</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open('ftp://ftp.ifremer.fr/ifremer/argo', '_blank')}
                      className="border-slate-300 text-slate-700 hover:bg-slate-50"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Waves className="w-5 h-5 text-green-600" />
                      <div>
                        <p className="font-medium text-slate-800">Indian Ocean ARGO</p>
                        <p className="text-sm text-slate-600">incois.gov.in/OON/index.jsp</p>
                      </div>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open('https://incois.gov.in/OON/index.jsp', '_blank')}
                      className="border-slate-300 text-slate-700 hover:bg-slate-50"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-slate-800 mb-3">Actions</h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <Button 
                    className="bg-blue-600 hover:bg-blue-700 text-white"
                    onClick={handleRefresh}
                    disabled={loading}
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                    {loading ? 'Refreshing...' : 'Refresh Data'}
                  </Button>
                  <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                    <Download className="w-4 h-4 mr-2" />
                    Export All
                  </Button>
                  <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                    <Eye className="w-4 h-4 mr-2" />
                    Full Screen
                  </Button>
                  <Button variant="outline" className="border-slate-300 text-slate-700 hover:bg-slate-50">
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Analytics
                  </Button>
                </div>
                
                {stats.lastDataUpdate && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      <span className="text-sm text-green-800">
                        Last updated: {new Date(stats.lastDataUpdate).toLocaleString()}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
