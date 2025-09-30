import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Fish, 
  Search, 
  Heart, 
  MapPin, 
  Thermometer, 
  Droplets, 
  AlertTriangle,
  CheckCircle,
  Info,
  ExternalLink,
  Download,
  Share2,
  BookOpen,
  Camera,
  Globe,
  Shield,
  Zap
} from "lucide-react";

interface MarineSpecies {
  id: string;
  name: string;
  scientificName: string;
  category: 'fish' | 'mammal' | 'invertebrate' | 'plant' | 'coral' | 'bird';
  habitat: string;
  depth: string;
  temperature: string;
  conservationStatus: 'least concern' | 'near threatened' | 'vulnerable' | 'endangered' | 'critically endangered';
  description: string;
  funFacts: string[];
  threats: string[];
  image: string;
  size: string;
  lifespan: string;
  diet: string;
  behavior: string;
  distribution: string[];
}

export function MarineLifePage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedSpecies, setSelectedSpecies] = useState<MarineSpecies | null>(null);

  const marineSpecies: MarineSpecies[] = [
    {
      id: "1",
      name: "Blue Whale",
      scientificName: "Balaenoptera musculus",
      category: "mammal",
      habitat: "Open ocean",
      depth: "Surface to 500m",
      temperature: "2-25°C",
      conservationStatus: "endangered",
      description: "The largest animal ever known to have lived on Earth, blue whales can reach lengths of up to 100 feet and weigh as much as 200 tons.",
      funFacts: [
        "A blue whale's heart is the size of a small car",
        "They can consume up to 4 tons of krill per day",
        "Their calls can be heard up to 1,000 miles away"
      ],
      threats: ["Ship strikes", "Ocean noise pollution", "Climate change", "Plastic pollution"],
      image: "/api/placeholder/400/300",
      size: "24-30 meters",
      lifespan: "80-90 years",
      diet: "Krill and small fish",
      behavior: "Migratory, social",
      distribution: ["All oceans", "Polar to tropical waters"]
    },
    {
      id: "2",
      name: "Great White Shark",
      scientificName: "Carcharodon carcharias",
      category: "fish",
      habitat: "Coastal and open ocean",
      depth: "Surface to 1,200m",
      temperature: "12-24°C",
      conservationStatus: "vulnerable",
      description: "One of the ocean's most powerful predators, great white sharks are apex predators with an incredible sense of smell and electroreception.",
      funFacts: [
        "They can detect one drop of blood in 25 gallons of water",
        "Great whites can reach speeds of 25 mph",
        "They have up to 300 teeth at any time"
      ],
      threats: ["Overfishing", "Bycatch", "Habitat loss", "Shark finning"],
      image: "/api/placeholder/400/300",
      size: "4-6 meters",
      lifespan: "70+ years",
      diet: "Seals, sea lions, fish, dolphins",
      behavior: "Solitary, migratory",
      distribution: ["Temperate waters worldwide", "Coastal areas"]
    },
    {
      id: "3",
      name: "Giant Pacific Octopus",
      scientificName: "Enteroctopus dofleini",
      category: "invertebrate",
      habitat: "Rocky reefs and kelp forests",
      depth: "0-1,500m",
      temperature: "5-15°C",
      conservationStatus: "least concern",
      description: "The largest octopus species, known for its intelligence, problem-solving abilities, and incredible camouflage skills.",
      funFacts: [
        "They have 3 hearts and blue blood",
        "Can change color and texture in milliseconds",
        "They can solve puzzles and use tools"
      ],
      threats: ["Overfishing", "Habitat destruction", "Ocean acidification"],
      image: "/api/placeholder/400/300",
      size: "3-5 meters arm span",
      lifespan: "3-5 years",
      diet: "Crabs, fish, mollusks",
      behavior: "Solitary, nocturnal",
      distribution: ["North Pacific", "From California to Japan"]
    },
    {
      id: "4",
      name: "Humpback Whale",
      scientificName: "Megaptera novaeangliae",
      category: "mammal",
      habitat: "All oceans",
      depth: "Surface to 200m",
      temperature: "0-28°C",
      conservationStatus: "least concern",
      description: "Known for their spectacular breaching behavior and complex songs, humpback whales are among the most acrobatic of all whales.",
      funFacts: [
        "Their songs can last up to 20 minutes",
        "They have the longest migration of any mammal",
        "Humpbacks are known for their bubble net feeding"
      ],
      threats: ["Ship strikes", "Entanglement in fishing gear", "Ocean noise"],
      image: "/api/placeholder/400/300",
      size: "12-16 meters",
      lifespan: "45-50 years",
      diet: "Krill and small fish",
      behavior: "Social, migratory",
      distribution: ["All oceans", "Polar to tropical waters"]
    },
    {
      id: "5",
      name: "Sea Turtle (Green)",
      scientificName: "Chelonia mydas",
      category: "reptile",
      habitat: "Coral reefs and seagrass beds",
      depth: "Surface to 1,000m",
      temperature: "20-30°C",
      conservationStatus: "endangered",
      description: "Green sea turtles are the largest hard-shelled sea turtles and play a crucial role in maintaining healthy seagrass beds.",
      funFacts: [
        "They can hold their breath for up to 5 hours",
        "Green turtles migrate thousands of miles",
        "They return to the same beach where they were born"
      ],
      threats: ["Plastic pollution", "Habitat loss", "Climate change", "Bycatch"],
      image: "/api/placeholder/400/300",
      size: "1-1.5 meters",
      lifespan: "80+ years",
      diet: "Seagrass and algae",
      behavior: "Migratory, solitary",
      distribution: ["Tropical and subtropical waters"]
    },
    {
      id: "6",
      name: "Coral (Brain Coral)",
      scientificName: "Diploria strigosa",
      category: "coral",
      habitat: "Coral reefs",
      depth: "1-30m",
      temperature: "25-29°C",
      conservationStatus: "vulnerable",
      description: "Brain coral is a massive reef-building coral that forms the foundation of coral reef ecosystems.",
      funFacts: [
        "Coral reefs support 25% of all marine life",
        "Brain coral can live for hundreds of years",
        "They have a symbiotic relationship with algae"
      ],
      threats: ["Ocean warming", "Ocean acidification", "Pollution", "Overfishing"],
      image: "/api/placeholder/400/300",
      size: "Up to 2 meters diameter",
      lifespan: "Hundreds of years",
      diet: "Photosynthesis and plankton",
      behavior: "Sessile, colonial",
      distribution: ["Caribbean", "Indo-Pacific"]
    },
    {
      id: "7",
      name: "Manta Ray",
      scientificName: "Mobula birostris",
      category: "fish",
      habitat: "Open ocean and coral reefs",
      depth: "Surface to 1,000m",
      temperature: "20-26°C",
      conservationStatus: "vulnerable",
      description: "The largest ray species, manta rays are gentle giants known for their intelligence and graceful swimming.",
      funFacts: [
        "They have the largest brain of any fish",
        "Manta rays can recognize themselves in mirrors",
        "They perform somersaults while feeding"
      ],
      threats: ["Overfishing", "Bycatch", "Habitat destruction", "Climate change"],
      image: "/api/placeholder/400/300",
      size: "5-7 meters wingspan",
      lifespan: "40+ years",
      diet: "Plankton and small fish",
      behavior: "Social, migratory",
      distribution: ["Tropical and subtropical waters"]
    },
    {
      id: "8",
      name: "Killer Whale (Orca)",
      scientificName: "Orcinus orca",
      category: "mammal",
      habitat: "All oceans",
      depth: "Surface to 1,000m",
      temperature: "-1 to 30°C",
      conservationStatus: "data deficient",
      description: "The ocean's apex predator, orcas are highly intelligent and social marine mammals with complex communication systems.",
      funFacts: [
        "Orcas are actually the largest dolphins",
        "They have distinct dialects by region",
        "They can live up to 100 years"
      ],
      threats: ["Pollution", "Noise pollution", "Prey depletion", "Habitat loss"],
      image: "/api/placeholder/400/300",
      size: "6-8 meters",
      lifespan: "50-100 years",
      diet: "Fish, seals, whales",
      behavior: "Highly social, intelligent",
      distribution: ["All oceans", "From Arctic to Antarctic"]
    }
  ];

  const categories = [
    { value: "all", label: "All Species", icon: Fish },
    { value: "fish", label: "Fish", icon: Fish },
    { value: "mammal", label: "Marine Mammals", icon: Heart },
    { value: "invertebrate", label: "Invertebrates", icon: Zap },
    { value: "coral", label: "Corals", icon: Shield },
    { value: "reptile", label: "Reptiles", icon: Globe }
  ];

  const filteredSpecies = marineSpecies.filter(species => {
    const matchesSearch = species.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         species.scientificName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "all" || species.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'least concern': return 'bg-green-500';
      case 'near threatened': return 'bg-yellow-500';
      case 'vulnerable': return 'bg-orange-500';
      case 'endangered': return 'bg-red-500';
      case 'critically endangered': return 'bg-red-700';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'least concern': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'near threatened': return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'vulnerable': return <AlertTriangle className="w-4 h-4 text-orange-600" />;
      case 'endangered': return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'critically endangered': return <AlertTriangle className="w-4 h-4 text-red-700" />;
      default: return <Info className="w-4 h-4 text-gray-600" />;
    }
  };

  return (
    <section id="marine" className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-primary mb-4">
            Marine Life Explorer
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Discover the incredible diversity of marine life, from the smallest plankton to the largest whales. 
            Learn about their habitats, behaviors, and conservation status.
          </p>
        </div>

        {/* Search and Filter */}
        <div className="mb-6 sm:mb-8">
          <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  placeholder="Search marine species..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 text-sm"
                />
              </div>
            </div>
            <div className="flex flex-wrap gap-1 sm:gap-2">
              {categories.map((category) => (
                <Button
                  key={category.value}
                  variant={selectedCategory === category.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.value)}
                  className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm px-2 sm:px-3"
                >
                  <category.icon className="w-3 h-3 sm:w-4 sm:h-4" />
                  <span className="hidden sm:inline">{category.label}</span>
                  <span className="sm:hidden">{category.label.split(' ')[0]}</span>
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Species Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {filteredSpecies.map((species) => (
            <Card 
              key={species.id} 
              className="shadow-ocean hover:shadow-wave transition-wave group cursor-pointer"
              onClick={() => setSelectedSpecies(species)}
            >
              <CardContent className="p-0">
                <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg flex items-center justify-center">
                  <Fish className="w-16 h-16 text-blue-400" />
                </div>
                <div className="p-3 sm:p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-primary text-sm sm:text-base truncate">{species.name}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground italic truncate">{species.scientificName}</p>
                    </div>
                    <div className="ml-2 flex-shrink-0">
                      {getStatusIcon(species.conservationStatus)}
                    </div>
                  </div>
                  
                  <div className="space-y-1 sm:space-y-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm">
                      <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground flex-shrink-0" />
                      <span className="truncate">{species.habitat}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm">
                      <Thermometer className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground flex-shrink-0" />
                      <span className="truncate">{species.temperature}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs sm:text-sm">
                      <Droplets className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground flex-shrink-0" />
                      <span className="truncate">{species.depth}</span>
                    </div>
                  </div>

                  <div className="mt-2 sm:mt-3 flex items-center justify-between">
                    <Badge 
                      variant="outline" 
                      className={`${getStatusColor(species.conservationStatus)} text-white border-0 text-xs`}
                    >
                      {species.conservationStatus.replace('_', ' ')}
                    </Badge>
                    <Button variant="ghost" size="sm" className="w-6 h-6 sm:w-8 sm:h-8">
                      <ExternalLink className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Species Detail Modal */}
        {selectedSpecies && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <CardHeader className="flex flex-row items-start justify-between">
                <div>
                  <CardTitle className="text-2xl">{selectedSpecies.name}</CardTitle>
                  <p className="text-muted-foreground italic">{selectedSpecies.scientificName}</p>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setSelectedSpecies(null)}
                >
                  ×
                </Button>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Image and Basic Info */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 rounded-lg flex items-center justify-center">
                    <Fish className="w-24 h-24 text-blue-400" />
                  </div>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground">Size</h4>
                        <p>{selectedSpecies.size}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground">Lifespan</h4>
                        <p>{selectedSpecies.lifespan}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground">Diet</h4>
                        <p>{selectedSpecies.diet}</p>
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground">Behavior</h4>
                        <p>{selectedSpecies.behavior}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {getStatusIcon(selectedSpecies.conservationStatus)}
                      <span className="font-medium">Conservation Status:</span>
                      <Badge 
                        variant="outline" 
                        className={`${getStatusColor(selectedSpecies.conservationStatus)} text-white border-0`}
                      >
                        {selectedSpecies.conservationStatus.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-semibold mb-2">Description</h3>
                  <p className="text-muted-foreground">{selectedSpecies.description}</p>
                </div>

                {/* Fun Facts */}
                <div>
                  <h3 className="font-semibold mb-2">Fun Facts</h3>
                  <ul className="space-y-1">
                    {selectedSpecies.funFacts.map((fact, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>{fact}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Threats */}
                <div>
                  <h3 className="font-semibold mb-2">Conservation Threats</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedSpecies.threats.map((threat, index) => (
                      <Badge key={index} variant="destructive">
                        {threat}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Distribution */}
                <div>
                  <h3 className="font-semibold mb-2">Distribution</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedSpecies.distribution.map((region, index) => (
                      <Badge key={index} variant="secondary">
                        {region}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4 border-t">
                  <Button variant="default">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Learn More
                  </Button>
                  <Button variant="outline">
                    <Camera className="w-4 h-4 mr-2" />
                    View Photos
                  </Button>
                  <Button variant="outline">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download Info
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Conservation Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <Card className="shadow-ocean">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-1">240,000+</h3>
              <p className="text-muted-foreground">Marine Species Discovered</p>
            </CardContent>
          </Card>

          <Card className="shadow-ocean">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <AlertTriangle className="w-6 h-6 text-red-600" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-1">2,000+</h3>
              <p className="text-muted-foreground">Species at Risk</p>
            </CardContent>
          </Card>

          <Card className="shadow-ocean">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Globe className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-1">71%</h3>
              <p className="text-muted-foreground">Ocean Coverage</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
