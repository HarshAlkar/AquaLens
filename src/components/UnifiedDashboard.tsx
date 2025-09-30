import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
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
  Send,
  Paperclip,
  Mic,
  Loader2,
  MessageSquare,
  BarChart3,
  Globe
} from "lucide-react";

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  reactions?: string[];
}

export function UnifiedDashboard() {
  const [selectedDataset, setSelectedDataset] = useState("temperature");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [selectedMetric, setSelectedMetric] = useState<string | null>(null);
  const [chartData, setChartData] = useState<any>(null);
  const [isLoadingChart, setIsLoadingChart] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      type: 'assistant',
      content: "Welcome to AquaLens. I can help you explore ocean science and data. Ask a question to begin.",
      timestamp: new Date(),
      reactions: []
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  // Auto-load chart data when component mounts and when dataset changes
  useEffect(() => {
    generateChartData(selectedDataset);
  }, [selectedDataset]); // eslint-disable-line react-hooks/exhaustive-deps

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

  const suggestedQuestions = [
    "Current global sea surface temperature",
    "Explain El Niño in simple terms",
    "Trends in sea level since 1993",
    "Marine biodiversity hotspots"
  ];

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "🐠 That's a fascinating question! Ocean temperatures vary by depth and location. The surface averages around 17°C globally, but it can range from -2°C in polar regions to 30°C in tropical areas.",
        "🌊 Great question! Marine biodiversity is incredible - we've discovered over 240,000 marine species, but scientists estimate there could be over 2 million species in our oceans!",
        "🌀 Ocean currents are like underwater rivers! They're driven by wind, temperature differences, and Earth's rotation. The Gulf Stream, for example, carries warm water from the Caribbean to Europe.",
        "📊 Sea level data shows rising trends due to thermal expansion and ice melting. I can show you detailed charts if you'd like to explore specific regions or time periods!"
      ];

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'assistant',
        content: responses[Math.floor(Math.random() * responses.length)],
        timestamp: new Date(),
        reactions: ['✨']
      };

      setMessages(prev => [...prev, assistantMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestedQuestion = (question: string) => {
    setInputValue(question);
  };

  const handleDownloadDataset = () => {
    // Simulate download functionality
    const data = {
      timestamp: new Date().toISOString(),
      metrics: oceanMetrics,
      updates: recentUpdates
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ocean-data.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCreateCustomView = () => {
    // Simulate custom view creation
    alert('Custom view creation feature coming soon!');
  };

  const handleSetDataAlerts = () => {
    // Simulate data alerts setup
    alert('Data alerts feature coming soon!');
  };

  const handleViewDetails = () => {
    // Simulate view details functionality
    alert('Detailed view feature coming soon!');
  };

  const handleExportData = () => {
    // Simulate export functionality
    const csvData = oceanMetrics.map(metric => 
      `${metric.title},${metric.value},${metric.change},${metric.trend}`
    ).join('\n');
    const blob = new Blob([csvData], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ocean-metrics.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExploreInteractiveMap = () => {
    // Simulate interactive map functionality
    alert('Interactive map feature coming soon!');
  };

  const handleAttachment = () => {
    // Simulate file attachment functionality
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*,.pdf,.doc,.docx';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        alert(`File selected: ${file.name}`);
      }
    };
    input.click();
  };

  const handleMicrophone = () => {
    // Simulate voice input functionality
    if ('webkitSpeechRecognition' in window) {
      const recognition = new (window as any).webkitSpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputValue(transcript);
      };
      
      recognition.start();
    } else {
      alert('Voice input not supported in this browser');
    }
  };

  // Generate realistic chart data
  const generateChartData = (type: string) => {
    console.log('Generating chart data for:', type);
    setIsLoadingChart(true);
    setChartData(null); // Clear previous data
    
    setTimeout(() => {
      let data;
      switch (type) {
        case 'temperature':
          data = {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
              label: 'Global Ocean Temperature (°C)',
              data: [16.2, 16.1, 16.5, 17.2, 18.1, 19.3, 20.1, 20.5, 19.8, 18.4, 17.1, 16.3],
              borderColor: '#3b82f6',
              backgroundColor: 'rgba(59, 130, 246, 0.1)',
              tension: 0.4,
              maxValue: 25
            }]
          };
          break;
        case 'salinity':
          data = {
            labels: ['Surface', '50m', '100m', '200m', '500m', '1000m', '2000m'],
            datasets: [{
              label: 'Salinity (‰)',
              data: [35.2, 35.1, 34.9, 34.7, 34.8, 34.9, 35.0],
              borderColor: '#10b981',
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              tension: 0.4,
              maxValue: 36
            }]
          };
          break;
        case 'currents':
          data = {
            labels: ['Gulf Stream', 'Kuroshio', 'Brazil Current', 'Agulhas', 'East Australian'],
            datasets: [{
              label: 'Current Speed (m/s)',
              data: [2.1, 1.8, 1.2, 1.5, 1.3],
              borderColor: '#8b5cf6',
              backgroundColor: 'rgba(139, 92, 246, 0.1)',
              tension: 0.4,
              maxValue: 3
            }]
          };
          break;
        case 'biodiversity':
          data = {
            labels: ['Coral Reefs', 'Kelp Forests', 'Mangroves', 'Seagrass', 'Open Ocean'],
            datasets: [{
              label: 'Species Diversity Index',
              data: [85, 72, 68, 45, 25],
              borderColor: '#f59e0b',
              backgroundColor: 'rgba(245, 158, 11, 0.1)',
              tension: 0.4,
              maxValue: 100
            }]
          };
          break;
        default:
          data = null;
      }
      console.log('Chart data generated:', data);
      setChartData(data);
      setIsLoadingChart(false);
    }, 1000);
  };

  const handleMetricClick = (metric: any) => {
    setSelectedMetric(metric.title);
    generateChartData(selectedDataset);
  };

  const handleDatasetChange = (dataset: string) => {
    setSelectedDataset(dataset);
    // Data will be loaded automatically by useEffect
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-primary mb-4">
            Ocean Data Dashboard & Chat
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-time ocean monitoring with AI-powered insights. Explore data and chat with our ocean science assistant.
          </p>
        </div>

        {/* Main Layout - Dashboard and Chat Side by Side */}
        <div className="grid grid-cols-1 xl:grid-cols-5 gap-4 sm:gap-6 xl:gap-8">
          {/* Dashboard Section - Takes 3/5 of the width on large screens, full width on mobile */}
          <div className="xl:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2 mb-4 sm:mb-6">
                <TabsTrigger value="dashboard" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                  <BarChart3 className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Dashboard</span>
                  <span className="sm:hidden">Dash</span>
                </TabsTrigger>
                <TabsTrigger value="data" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                  <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">Data Explorer</span>
                  <span className="sm:hidden">Data</span>
                </TabsTrigger>
              </TabsList>

              <TabsContent value="dashboard">
                {/* Key Metrics */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-4 xl:gap-6 mb-6 sm:mb-8">
                  {oceanMetrics.map((metric, index) => (
                    <Card 
                      key={index} 
                      className={`shadow-ocean hover:shadow-wave transition-wave group cursor-pointer ${
                        selectedMetric === metric.title ? 'ring-2 ring-primary' : ''
                      }`}
                      onClick={() => handleMetricClick(metric)}
                    >
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex items-center justify-between mb-3 sm:mb-4">
                          <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center ${
                            metric.color === 'coral' ? 'coral-gradient' :
                            metric.color === 'ocean' ? 'ocean-gradient' :
                            metric.color === 'seafoam' ? 'seafoam-gradient' :
                            'bg-primary'
                          }`}>
                            <metric.icon className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                          </div>
                          <div className={`flex items-center gap-1 text-xs sm:text-sm ${
                            metric.trend === 'up' ? 'text-coral-500' : 'text-blue-500'
                          }`}>
                            {metric.trend === 'up' ? <TrendingUp className="w-3 h-3 sm:w-4 sm:h-4" /> : <TrendingDown className="w-3 h-3 sm:w-4 sm:h-4" />}
                            {metric.change}
                          </div>
                        </div>
                        <h3 className="text-xl sm:text-2xl font-bold text-primary mb-1">{metric.value}</h3>
                        <p className="text-xs sm:text-sm text-muted-foreground">{metric.title}</p>
                        {selectedMetric === metric.title && (
                          <div className="mt-2 text-xs text-primary font-medium">
                            📊 Click to view detailed chart
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Data Visualization */}
                <Card className="shadow-wave mb-6 sm:mb-8">
                  <CardHeader className="p-4 sm:p-6">
                    <CardTitle className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                      <span className="text-lg sm:text-xl">Ocean Data Visualization</span>
                      <div className="flex gap-2">
                        <Button variant="wave" size="sm" onClick={handleViewDetails} className="text-xs sm:text-sm">
                          <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">View Details</span>
                          <span className="sm:hidden">View</span>
                        </Button>
                        <Button variant="outline" size="sm" onClick={handleExportData} className="text-xs sm:text-sm">
                          <Download className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">Export</span>
                          <span className="sm:hidden">Export</span>
                        </Button>
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Tabs value={selectedDataset} onValueChange={handleDatasetChange}>
                      <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
                        <TabsTrigger value="temperature" className="text-xs sm:text-sm">Temp</TabsTrigger>
                        <TabsTrigger value="salinity" className="text-xs sm:text-sm">Salinity</TabsTrigger>
                        <TabsTrigger value="currents" className="text-xs sm:text-sm">Currents</TabsTrigger>
                        <TabsTrigger value="biodiversity" className="text-xs sm:text-sm">Marine</TabsTrigger>
                      </TabsList>
                      
                      <TabsContent value="temperature" className="mt-4 sm:mt-6">
                        <div className="h-48 sm:h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 sm:p-6">
                          {isLoadingChart ? (
                            <div className="flex items-center justify-center h-full">
                              <div className="text-center">
                                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                <p className="text-blue-600 font-medium">Loading temperature data...</p>
                              </div>
                            </div>
                          ) : chartData ? (
                            <div className="h-full">
                              <h3 className="text-lg font-semibold text-blue-800 mb-4">Global Ocean Temperature Trends</h3>
                              <div className="h-56 bg-white rounded-lg p-4 shadow-sm">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm text-gray-600">Monthly Average (°C)</span>
                                  <span className="text-sm font-medium text-blue-600">17.2°C</span>
                                </div>
                                {/* Debug info */}
                                <div className="text-xs text-gray-400 mb-2">
                                  Debug: {chartData ? `Data loaded (${chartData.datasets?.[0]?.data?.length || 0} points)` : 'No data'}
                                </div>
                                <div className="h-40 flex items-end justify-center gap-2">
                                  {chartData && chartData.datasets && chartData.datasets[0] && chartData.datasets[0].data ? (
                                    chartData.datasets[0].data.map((value: number, index: number) => (
                                      <div key={index} className="flex flex-col items-center justify-end" style={{ width: 'calc(100% / 12)' }}>
                                        <div 
                                          className="w-8 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-sm shadow-sm hover:from-blue-600 hover:to-blue-500 transition-all duration-300 cursor-pointer"
                                          style={{ height: `${Math.max((value / (chartData.datasets[0].maxValue || 25)) * 100, 15)}%`, minHeight: '12px' }}
                                          title={`${chartData.labels[index]}: ${value}°C`}
                                        ></div>
                                        <span className="text-xs text-gray-500 mt-1 text-center w-full">{chartData.labels[index]}</span>
                                      </div>
                                    ))
                                  ) : (
                                    <div className="text-center text-gray-500">No data available</div>
                                  )}
                                </div>
                                <div className="mt-2 text-xs text-gray-400 text-center">
                                  Hover over bars to see exact values
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center h-full">
                              <div className="text-center">
                                <Thermometer className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-blue-800 mb-2">Global Ocean Temperature</h3>
                                <p className="text-blue-600 mb-4">Click a metric above to load data</p>
                                <Button variant="default" onClick={() => generateChartData('temperature')}>
                                  <Zap className="w-4 h-4 mr-2" />
                                  Load Temperature Data
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      </TabsContent>

                      <TabsContent value="salinity" className="mt-6">
                        <div className="h-64 bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-6">
                          {isLoadingChart ? (
                            <div className="flex items-center justify-center h-full">
                              <div className="text-center">
                                <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                <p className="text-green-600 font-medium">Loading salinity data...</p>
                              </div>
                            </div>
                          ) : chartData ? (
                            <div className="h-full">
                              <h3 className="text-lg font-semibold text-green-800 mb-4">Ocean Salinity Profile</h3>
                              <div className="h-56 bg-white rounded-lg p-4 shadow-sm">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm text-gray-600">Depth vs Salinity (‰)</span>
                                  <span className="text-sm font-medium text-green-600">34.9‰</span>
                                </div>
                                <div className="h-40 flex items-end justify-center gap-2">
                                  {chartData && chartData.datasets && chartData.datasets[0] && chartData.datasets[0].data ? (
                                    chartData.datasets[0].data.map((value: number, index: number) => (
                                      <div key={index} className="flex flex-col items-center justify-end" style={{ width: 'calc(100% / 7)' }}>
                                        <div 
                                          className="w-8 bg-gradient-to-t from-green-500 to-green-400 rounded-t-sm shadow-sm hover:from-green-600 hover:to-green-500 transition-all duration-300 cursor-pointer"
                                          style={{ height: `${Math.max((value / (chartData.datasets[0].maxValue || 36)) * 100, 15)}%`, minHeight: '12px' }}
                                          title={`${chartData.labels[index]}: ${value}‰`}
                                        ></div>
                                        <span className="text-xs text-gray-500 mt-1 text-center w-full">{chartData.labels[index]}</span>
                                      </div>
                                    ))
                                  ) : (
                                    <div className="text-center text-gray-500">No data available</div>
                                  )}
                                </div>
                                <div className="mt-2 text-xs text-gray-400 text-center">
                                  Hover over bars to see exact values
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center h-full">
                              <div className="text-center">
                                <Waves className="w-16 h-16 text-green-400 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-green-800 mb-2">Ocean Salinity Levels</h3>
                                <p className="text-green-600 mb-4">Click a metric above to load data</p>
                                <Button variant="default" onClick={() => generateChartData('salinity')}>
                                  <Zap className="w-4 h-4 mr-2" />
                                  Load Salinity Data
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      </TabsContent>

                      <TabsContent value="currents" className="mt-6">
                        <div className="h-64 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-6">
                          {isLoadingChart ? (
                            <div className="flex items-center justify-center h-full">
                              <div className="text-center">
                                <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                <p className="text-purple-600 font-medium">Loading current data...</p>
                              </div>
                            </div>
                          ) : chartData ? (
                            <div className="h-full">
                              <h3 className="text-lg font-semibold text-purple-800 mb-4">Major Ocean Currents</h3>
                              <div className="h-56 bg-white rounded-lg p-4 shadow-sm">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm text-gray-600">Current Speed (m/s)</span>
                                  <span className="text-sm font-medium text-purple-600">1.6 m/s avg</span>
                                </div>
                                <div className="h-40 flex items-end justify-center gap-2">
                                  {chartData && chartData.datasets && chartData.datasets[0] && chartData.datasets[0].data ? (
                                    chartData.datasets[0].data.map((value: number, index: number) => (
                                      <div key={index} className="flex flex-col items-center justify-end" style={{ width: 'calc(100% / 5)' }}>
                                        <div 
                                          className="w-8 bg-gradient-to-t from-purple-500 to-purple-400 rounded-t-sm shadow-sm hover:from-purple-600 hover:to-purple-500 transition-all duration-300 cursor-pointer"
                                          style={{ height: `${Math.max((value / (chartData.datasets[0].maxValue || 3)) * 100, 20)}%`, minHeight: '15px' }}
                                          title={`${chartData.labels[index]}: ${value} m/s`}
                                        ></div>
                                        <span className="text-xs text-gray-500 mt-1 text-center w-full">{chartData.labels[index]}</span>
                                      </div>
                                    ))
                                  ) : (
                                    <div className="text-center text-gray-500">No data available</div>
                                  )}
                                </div>
                                <div className="mt-2 text-xs text-gray-400 text-center">
                                  Hover over bars to see exact values
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center h-full">
                              <div className="text-center">
                                <Waves className="w-16 h-16 text-purple-400 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-purple-800 mb-2">Ocean Currents</h3>
                                <p className="text-purple-600 mb-4">Click a metric above to load data</p>
                                <Button variant="default" onClick={() => generateChartData('currents')}>
                                  <Zap className="w-4 h-4 mr-2" />
                                  Load Current Data
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      </TabsContent>

                      <TabsContent value="biodiversity" className="mt-6">
                        <div className="h-64 bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-6">
                          {isLoadingChart ? (
                            <div className="flex items-center justify-center h-full">
                              <div className="text-center">
                                <div className="w-8 h-8 border-4 border-orange-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                                <p className="text-orange-600 font-medium">Loading biodiversity data...</p>
                              </div>
                            </div>
                          ) : chartData ? (
                            <div className="h-full">
                              <h3 className="text-lg font-semibold text-orange-800 mb-4">Marine Biodiversity Index</h3>
                              <div className="h-56 bg-white rounded-lg p-4 shadow-sm">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="text-sm text-gray-600">Species Diversity Index</span>
                                  <span className="text-sm font-medium text-orange-600">59 avg</span>
                                </div>
                                <div className="h-40 flex items-end justify-center gap-2">
                                  {chartData && chartData.datasets && chartData.datasets[0] && chartData.datasets[0].data ? (
                                    chartData.datasets[0].data.map((value: number, index: number) => (
                                      <div key={index} className="flex flex-col items-center justify-end" style={{ width: 'calc(100% / 5)' }}>
                                        <div 
                                          className="w-8 bg-gradient-to-t from-orange-500 to-orange-400 rounded-t-sm shadow-sm hover:from-orange-600 hover:to-orange-500 transition-all duration-300 cursor-pointer"
                                          style={{ height: `${Math.max((value / (chartData.datasets[0].maxValue || 100)) * 100, 15)}%`, minHeight: '12px' }}
                                          title={`${chartData.labels[index]}: ${value}%`}
                                        ></div>
                                        <span className="text-xs text-gray-500 mt-1 text-center w-full">{chartData.labels[index]}</span>
                                      </div>
                                    ))
                                  ) : (
                                    <div className="text-center text-gray-500">No data available</div>
                                  )}
                                </div>
                                <div className="mt-2 text-xs text-gray-400 text-center">
                                  Hover over bars to see exact values
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center justify-center h-full">
                              <div className="text-center">
                                <Fish className="w-16 h-16 text-orange-400 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-orange-800 mb-2">Marine Biodiversity</h3>
                                <p className="text-orange-600 mb-4">Click a metric above to load data</p>
                                <Button variant="default" onClick={() => generateChartData('biodiversity')}>
                                  <Zap className="w-4 h-4 mr-2" />
                                  Load Biodiversity Data
                                </Button>
                              </div>
                            </div>
                          )}
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="data">
                <Card className="shadow-wave">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5" />
                      Advanced Data Explorer
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {/* Data Source Selection */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                              <Thermometer className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold">Temperature Data</h4>
                              <p className="text-sm text-muted-foreground">Global ocean temperature records</p>
                            </div>
                          </div>
                        </Card>
                        
                        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                              <Waves className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold">Salinity Data</h4>
                              <p className="text-sm text-muted-foreground">Ocean salinity measurements</p>
                            </div>
                          </div>
                        </Card>
                        
                        <Card className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                              <Fish className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold">Biodiversity Data</h4>
                              <p className="text-sm text-muted-foreground">Marine species distribution</p>
                            </div>
                          </div>
                        </Card>
                      </div>

                      {/* Data Visualization Tools */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Card className="p-6">
                          <h4 className="font-semibold mb-4">Data Analysis Tools</h4>
                          <div className="space-y-3">
                            <Button variant="outline" className="w-full justify-start">
                              <BarChart3 className="w-4 h-4 mr-2" />
                              Time Series Analysis
                            </Button>
                            <Button variant="outline" className="w-full justify-start">
                              <MapPin className="w-4 h-4 mr-2" />
                              Geographic Mapping
                            </Button>
                            <Button variant="outline" className="w-full justify-start">
                              <TrendingUp className="w-4 h-4 mr-2" />
                              Trend Analysis
                            </Button>
                            <Button variant="outline" className="w-full justify-start">
                              <Download className="w-4 h-4 mr-2" />
                              Export Data
                            </Button>
                          </div>
                        </Card>

                        <Card className="p-6">
                          <h4 className="font-semibold mb-4">Quick Stats</h4>
                          <div className="space-y-4">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">Total Data Points</span>
                              <span className="font-semibold">2.4M</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">Last Updated</span>
                              <span className="font-semibold">2 hours ago</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">Data Quality</span>
                              <span className="font-semibold text-green-600">94%</span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-muted-foreground">Coverage</span>
                              <span className="font-semibold">Global</span>
                            </div>
                          </div>
                        </Card>
                      </div>

                      {/* Interactive Map Placeholder */}
                      <Card className="p-6">
                        <h4 className="font-semibold mb-4">Interactive Ocean Map</h4>
                        <div className="h-64 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg flex items-center justify-center">
                          <div className="text-center">
                            <Globe className="w-16 h-16 text-blue-400 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-blue-800 mb-2">Global Ocean Data Map</h3>
                            <p className="text-blue-600 mb-4">Interactive mapping feature coming soon!</p>
                            <Button variant="default" onClick={() => alert('Interactive map feature coming soon!')}>
                              <Eye className="w-4 h-4 mr-2" />
                              Launch Map Explorer
                            </Button>
                          </div>
                        </div>
                      </Card>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Chat Section - Takes 2/5 of the width on large screens, full width on mobile */}
          <div className="xl:col-span-2">
            <Card className="shadow-ocean h-full min-h-[500px] sm:min-h-[600px] xl:min-h-0">
              <CardHeader className="pb-3 sm:pb-4 p-4 sm:p-6">
                <CardTitle className="flex items-center gap-2 text-sm sm:text-base">
                  <MessageSquare className="w-4 h-4 sm:w-5 sm:h-5" />
                  AquaLens Assistant
                </CardTitle>
                <p className="text-xs sm:text-sm text-muted-foreground">Ask anything about ocean science and data.</p>
              </CardHeader>
              
              <CardContent className="flex flex-col h-[calc(100%-80px)] p-4 sm:p-6">
                {/* Chat Messages */}
                <div className="flex-1 overflow-y-auto px-2 sm:px-4 py-3 space-y-3 sm:space-y-4 mb-4 min-h-[300px] sm:min-h-[400px]">
                  {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[90%] sm:max-w-[85%] rounded-2xl px-3 py-2 text-xs sm:text-sm leading-relaxed ${
                          message.type === 'user'
                            ? 'bg-primary/20 text-primary border border-primary/30'
                            : 'bg-muted/50 text-foreground border border-muted'
                        }`}
                      >
                        <p>{message.content}</p>
                        <div className="mt-1 text-[10px] opacity-60">{message.timestamp.toLocaleTimeString()}</div>
                      </div>
                    </div>
                  ))}

                  {isTyping && (
                    <div className="flex justify-start">
                      <div className="rounded-2xl px-3 py-2 bg-muted/50 text-foreground border border-muted flex items-center gap-2">
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span className="text-xs opacity-80">Thinking…</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Suggested prompts */}
                <div className="mb-3 sm:mb-4 p-3 bg-muted/10 rounded-lg">
                  <h4 className="text-xs sm:text-sm font-medium text-muted-foreground mb-2">💡 Suggested Questions:</h4>
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {suggestedQuestions.map((question, index) => (
                      <Button
                        key={index}
                        variant="ghost"
                        size="sm"
                        onClick={() => handleSuggestedQuestion(question)}
                        className="text-xs text-muted-foreground hover:bg-muted/50 border border-muted/50 text-center hover:border-primary/50 hover:text-primary transition-colors"
                      >
                        <span className="truncate max-w-[120px] sm:max-w-none">{question}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Chat Input */}
                <div className="flex items-center gap-1 sm:gap-2 p-2 sm:p-3 bg-muted/20 rounded-lg">
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-muted/50 w-8 h-8 sm:w-10 sm:h-10" onClick={handleAttachment}>
                    <Paperclip className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:bg-muted/50 w-8 h-8 sm:w-10 sm:h-10" onClick={handleMicrophone}>
                    <Mic className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Ask about ocean science…"
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1 rounded-full h-8 sm:h-10 text-xs sm:text-sm"
                  />
                  <Button 
                    onClick={handleSendMessage} 
                    variant="default" 
                    size="icon" 
                    disabled={!inputValue.trim() || isTyping}
                    className="h-8 w-8 sm:h-10 sm:w-10"
                  >
                    <Send className="w-3 h-3 sm:w-4 sm:h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Additional Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6 mt-8">
          {/* Real-time Updates */}
          <Card className="shadow-ocean">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Recent Updates
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentUpdates.slice(0, 3).map((update, index) => (
                <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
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
              <Button variant="default" className="w-full justify-start" onClick={handleDownloadDataset}>
                <Download className="w-4 h-4" />
                Download Dataset
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={handleCreateCustomView}>
                <Eye className="w-4 h-4" />
                Create Custom View
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={handleSetDataAlerts}>
                <Zap className="w-4 h-4" />
                Set Data Alerts
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
