import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Waves, Thermometer, Zap, Eye } from "lucide-react";

interface OceanDataPoint {
  id: string;
  lat: number;
  lng: number;
  temperature: number;
  region: string;
  status: "normal" | "warming" | "cooling";
}

export function InteractiveOceanMap() {
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<OceanDataPoint | null>(null);

  const oceanDataPoints: OceanDataPoint[] = [
    { id: "1", lat: 40, lng: -20, temperature: 12.8, region: "North Atlantic", status: "normal" },
    { id: "2", lat: 0, lng: -140, temperature: 28.1, region: "Pacific Equatorial", status: "warming" },
    { id: "3", lat: 75, lng: 0, temperature: -1.2, region: "Arctic Ocean", status: "warming" },
    { id: "4", lat: 35, lng: 15, temperature: 19.4, region: "Mediterranean Sea", status: "cooling" },
    { id: "5", lat: -20, lng: 50, temperature: 24.6, region: "Indian Ocean", status: "normal" },
    { id: "6", lat: -40, lng: -60, temperature: 8.9, region: "South Atlantic", status: "normal" },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "warming": return "coral";
      case "cooling": return "teal";
      default: return "aquamarine";
    }
  };

  const getStatusEmoji = (status: string) => {
    switch (status) {
      case "warming": return "🔥";
      case "cooling": return "❄️";
      default: return "🌊";
    }
  };

  return (
    <Card className="shadow-wave border-primary/10 relative overflow-hidden">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 ocean-gradient rounded-full flex items-center justify-center animate-gentle-wave">
              <MapPin className="w-4 h-4 text-white" />
            </div>
            <span>Interactive Ocean Map</span>
          </div>
          <Button variant="seashell" size="sm">
            <Eye className="w-4 h-4" />
            Full Screen
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {/* Stylized Ocean Map */}
        <div className="h-80 relative ocean-gradient overflow-hidden">
          {/* Wave Overlay Effect */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-0 left-0 w-full h-8 bg-gradient-to-b from-white/10 to-transparent animate-current"></div>
            <div className="absolute bottom-0 left-0 w-full h-8 bg-gradient-to-t from-white/10 to-transparent animate-current" style={{ animationDelay: '5s' }}></div>
          </div>

          {/* Underwater Light Rays */}
          <div className="absolute inset-0 light-rays opacity-20"></div>

          {/* Ocean Data Points as Floating Markers */}
          {oceanDataPoints.map((point) => (
            <Button
              key={point.id}
              variant={getStatusColor(point.status)}
              size="sm"
              className="absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full w-12 h-12 p-0 shadow-bubble hover:shadow-wave transition-bubble animate-gentle-wave"
              style={{
                left: `${((point.lng + 180) / 360) * 100}%`,
                top: `${((90 - point.lat) / 180) * 100}%`,
                animationDelay: `${point.id}s`
              }}
              onMouseEnter={() => setHoveredPoint(point)}
              onMouseLeave={() => setHoveredPoint(null)}
              onClick={() => setSelectedRegion(point.region)}
            >
              <div className="flex flex-col items-center text-xs">
                <span className="text-lg">{getStatusEmoji(point.status)}</span>
                <span className="text-xs font-medium">{point.temperature}°C</span>
              </div>
            </Button>
          ))}

          {/* Floating Elements */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-8 left-16 text-2xl animate-bubble-dance opacity-40" style={{ animationDelay: '2s' }}>🐋</div>
            <div className="absolute bottom-12 right-20 text-xl animate-bubble-dance opacity-40" style={{ animationDelay: '6s' }}>🐠</div>
            <div className="absolute top-1/2 left-8 text-lg animate-bubble-dance opacity-40" style={{ animationDelay: '10s' }}>🌊</div>
            <div className="absolute bottom-8 left-1/3 text-xl animate-bubble-dance opacity-40" style={{ animationDelay: '14s' }}>⭐</div>
          </div>

          {/* Region Label */}
          {selectedRegion && (
            <div className="absolute top-4 left-4 pearl-gradient rounded-full px-4 py-2 shadow-bubble animate-drift-in">
              <span className="text-sm font-medium text-primary">📍 {selectedRegion}</span>
            </div>
          )}
        </div>

        {/* Hover Tooltip */}
        {hoveredPoint && (
          <div className="absolute bottom-4 left-4 right-4 pearl-gradient rounded-lg p-3 shadow-bubble border border-primary/20 animate-drift-in">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="font-medium text-primary">{hoveredPoint.region}</h4>
                <p className="text-sm text-muted-foreground">Ocean Temperature Data</p>
              </div>
              <div className="flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-primary" />
                <span className="text-lg font-bold text-primary">{hoveredPoint.temperature}°C</span>
                <span className="text-xl">{getStatusEmoji(hoveredPoint.status)}</span>
              </div>
            </div>
          </div>
        )}

        {/* Legend */}
        <div className="p-4 border-t border-border/20 pearl-gradient">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 coral-gradient rounded-full"></div>
                <span className="text-muted-foreground">🔥 Warming</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 teal-gradient rounded-full"></div>
                <span className="text-muted-foreground">❄️ Cooling</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 aquamarine-gradient rounded-full"></div>
                <span className="text-muted-foreground">🌊 Normal</span>
              </div>
            </div>
            <Button variant="seashell" size="sm">
              <Zap className="w-4 h-4" />
              Real-time Updates
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}