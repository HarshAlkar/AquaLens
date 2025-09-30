import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { 
  Search, 
  BookOpen, 
  Microscope, 
  Globe, 
  Calendar,
  Users,
  Award,
  Download,
  Share2,
  ExternalLink,
  FileText,
  BarChart3,
  TrendingUp,
  Target,
  Lightbulb,
  Clock,
  MapPin,
  Database,
  Filter,
  Eye,
  Heart,
  Star,
  AlertCircle,
  CheckCircle,
  Info
} from "lucide-react";

interface ResearchProject {
  id: string;
  title: string;
  leadResearcher: string;
  institution: string;
  category: 'climate' | 'biodiversity' | 'oceanography' | 'conservation' | 'technology' | 'policy';
  status: 'ongoing' | 'completed' | 'planning' | 'published';
  startDate: string;
  endDate?: string;
  description: string;
  objectives: string[];
  methodology: string;
  findings: string[];
  impact: string;
  funding: string;
  collaborators: string[];
  publications: string[];
  tags: string[];
  image: string;
  progress: number;
  priority: 'high' | 'medium' | 'low';
}

export function ResearchPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<ResearchProject | null>(null);
  const [activeTab, setActiveTab] = useState("projects");

  const researchProjects: ResearchProject[] = [
    {
      id: "1",
      title: "Ocean Acidification Impact on Coral Reefs",
      leadResearcher: "Dr. Sarah Chen",
      institution: "Scripps Institution of Oceanography",
      category: "climate",
      status: "ongoing",
      startDate: "2023-01-15",
      description: "Comprehensive study examining the effects of ocean acidification on coral reef ecosystems in the Pacific Ocean, focusing on calcification rates and biodiversity changes.",
      objectives: [
        "Measure pH levels in coral reef environments",
        "Assess coral calcification rates under acidified conditions",
        "Document biodiversity changes in affected areas",
        "Develop mitigation strategies for reef protection"
      ],
      methodology: "Multi-year field study using underwater sensors, coral sampling, and biodiversity surveys across 15 reef sites in the Pacific.",
      findings: [
        "30% reduction in coral calcification rates observed",
        "Significant biodiversity loss in acidified areas",
        "Some species showing adaptation capabilities",
        "Temperature and acidification compound effects"
      ],
      impact: "Critical data for coral reef conservation policies and climate change mitigation strategies.",
      funding: "National Science Foundation - $2.4M",
      collaborators: ["University of Hawaii", "NOAA", "Coral Reef Alliance"],
      publications: [
        "Chen et al. (2024) - Nature Climate Change",
        "Ocean Acidification Effects on Coral Calcification - Marine Biology"
      ],
      tags: ["coral reefs", "ocean acidification", "climate change", "biodiversity"],
      image: "/api/placeholder/400/300",
      progress: 75,
      priority: "high"
    },
    {
      id: "2",
      title: "Deep Sea Biodiversity Discovery Project",
      leadResearcher: "Dr. Marcus Rodriguez",
      institution: "Woods Hole Oceanographic Institution",
      category: "biodiversity",
      status: "ongoing",
      startDate: "2022-06-01",
      description: "Exploring previously unexplored deep-sea ecosystems to discover new species and understand biodiversity patterns in the abyssal zone.",
      objectives: [
        "Catalog new species in deep-sea environments",
        "Map biodiversity hotspots in abyssal zones",
        "Study adaptation mechanisms of deep-sea organisms",
        "Assess conservation needs for deep-sea ecosystems"
      ],
      methodology: "ROV-based exploration, DNA sequencing, environmental DNA sampling, and habitat mapping at depths of 3000-6000m.",
      findings: [
        "Discovered 47 new species in first year",
        "Identified 3 new biodiversity hotspots",
        "Found unique adaptation mechanisms",
        "Documented previously unknown ecosystem interactions"
      ],
      impact: "Expanding our understanding of deep-sea biodiversity and informing conservation strategies for unexplored ocean regions.",
      funding: "National Geographic Society - $1.8M",
      collaborators: ["Monterey Bay Aquarium", "Deep Ocean Exploration Institute"],
      publications: [
        "Rodriguez et al. (2024) - Science",
        "Deep Sea Biodiversity Patterns - Nature Ecology"
      ],
      tags: ["deep sea", "biodiversity", "new species", "exploration"],
      image: "/api/placeholder/400/300",
      progress: 60,
      priority: "high"
    },
    {
      id: "3",
      title: "Marine Plastic Pollution Tracking System",
      leadResearcher: "Dr. Elena Kowalski",
      institution: "University of California, San Diego",
      category: "technology",
      status: "completed",
      startDate: "2021-03-01",
      endDate: "2023-12-31",
      description: "Development of AI-powered satellite tracking system to monitor marine plastic pollution in real-time and predict accumulation patterns.",
      objectives: [
        "Develop satellite-based plastic detection algorithms",
        "Create real-time pollution tracking system",
        "Predict plastic accumulation hotspots",
        "Provide data for cleanup operations"
      ],
      methodology: "Machine learning analysis of satellite imagery, ocean current modeling, and field validation studies across major ocean gyres.",
      findings: [
        "95% accuracy in plastic detection from space",
        "Identified 12 major accumulation zones",
        "Developed predictive models for plastic movement",
        "Enabled targeted cleanup operations"
      ],
      impact: "Revolutionary tool for marine plastic pollution monitoring and cleanup operations, adopted by 15 countries.",
      funding: "European Union Horizon 2020 - $3.2M",
      collaborators: ["ESA", "Ocean Cleanup Foundation", "Google Earth Engine"],
      publications: [
        "Kowalski et al. (2023) - Nature Sustainability",
        "AI for Marine Plastic Detection - Remote Sensing"
      ],
      tags: ["plastic pollution", "satellite technology", "AI", "cleanup"],
      image: "/api/placeholder/400/300",
      progress: 100,
      priority: "high"
    },
    {
      id: "4",
      title: "Ocean Current Modeling for Climate Prediction",
      leadResearcher: "Dr. James Thompson",
      institution: "MIT Ocean Engineering",
      category: "oceanography",
      status: "ongoing",
      startDate: "2023-09-01",
      description: "Advanced modeling of ocean currents to improve climate prediction accuracy and understand heat distribution in global oceans.",
      objectives: [
        "Develop high-resolution ocean current models",
        "Improve climate prediction accuracy",
        "Study heat distribution in oceans",
        "Understand current system changes under climate change"
      ],
      methodology: "Supercomputer simulations using advanced fluid dynamics, satellite data integration, and machine learning optimization.",
      findings: [
        "Improved climate prediction accuracy by 23%",
        "Identified new current patterns in warming oceans",
        "Developed early warning system for extreme weather",
        "Created public access climate data portal"
      ],
      impact: "Enhanced climate prediction models used by IPCC and national weather services worldwide.",
      funding: "National Oceanic and Atmospheric Administration - $4.1M",
      collaborators: ["NASA", "UK Met Office", "Australian Bureau of Meteorology"],
      publications: [
        "Thompson et al. (2024) - Journal of Climate",
        "Ocean Current Modeling Advances - Geophysical Research Letters"
      ],
      tags: ["ocean currents", "climate modeling", "prediction", "weather"],
      image: "/api/placeholder/400/300",
      progress: 45,
      priority: "medium"
    },
    {
      id: "5",
      title: "Marine Protected Area Effectiveness Study",
      leadResearcher: "Dr. Maria Santos",
      institution: "University of British Columbia",
      category: "conservation",
      status: "ongoing",
      startDate: "2022-01-01",
      description: "Comprehensive evaluation of marine protected areas worldwide to assess their effectiveness in biodiversity conservation and fisheries management.",
      objectives: [
        "Evaluate biodiversity recovery in MPAs",
        "Assess fisheries spillover effects",
        "Study social and economic impacts",
        "Develop MPA design guidelines"
      ],
      methodology: "Meta-analysis of 200+ MPAs globally, field surveys, satellite monitoring, and stakeholder interviews.",
      findings: [
        "MPAs show 40% higher biodiversity than unprotected areas",
        "Spillover effects benefit adjacent fisheries",
        "Community involvement crucial for success",
        "Size and connectivity are key design factors"
      ],
      impact: "Informing global marine conservation policy and MPA design standards for maximum effectiveness.",
      funding: "World Wildlife Fund - $1.5M",
      collaborators: ["IUCN", "Fisheries and Oceans Canada", "Marine Conservation Institute"],
      publications: [
        "Santos et al. (2024) - Conservation Biology",
        "MPA Effectiveness Global Review - Science"
      ],
      tags: ["marine protected areas", "conservation", "biodiversity", "fisheries"],
      image: "/api/placeholder/400/300",
      progress: 80,
      priority: "high"
    },
    {
      id: "6",
      title: "Sustainable Aquaculture Development",
      leadResearcher: "Dr. Ahmed Hassan",
      institution: "Norwegian Institute of Marine Research",
      category: "technology",
      status: "planning",
      startDate: "2024-06-01",
      description: "Developing sustainable aquaculture systems that minimize environmental impact while maximizing food production for growing global population.",
      objectives: [
        "Design zero-waste aquaculture systems",
        "Develop sustainable feed alternatives",
        "Minimize environmental impact",
        "Scale production for global food security"
      ],
      methodology: "Pilot-scale aquaculture facilities, life cycle assessments, environmental monitoring, and economic modeling.",
      findings: [
        "System design completed",
        "Pilot facility construction in progress",
        "Initial environmental impact assessments positive",
        "Economic viability models developed"
      ],
      impact: "Potential to revolutionize aquaculture industry with sustainable, scalable food production systems.",
      funding: "European Research Council - $2.8M",
      collaborators: ["FAO", "World Bank", "Aquaculture Stewardship Council"],
      publications: [
        "Hassan et al. (2024) - Aquaculture",
        "Sustainable Aquaculture Systems - Nature Food"
      ],
      tags: ["aquaculture", "sustainability", "food security", "innovation"],
      image: "/api/placeholder/400/300",
      progress: 25,
      priority: "medium"
    }
  ];

  const categories = [
    { value: "all", label: "All Research", icon: BookOpen },
    { value: "climate", label: "Climate Research", icon: TrendingUp },
    { value: "biodiversity", label: "Biodiversity", icon: Heart },
    { value: "oceanography", label: "Oceanography", icon: Globe },
    { value: "conservation", label: "Conservation", icon: Target },
    { value: "technology", label: "Technology", icon: Microscope },
    { value: "policy", label: "Policy", icon: FileText }
  ];

  const filteredProjects = researchProjects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.leadResearcher.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.institution.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ongoing': return 'bg-blue-500';
      case 'completed': return 'bg-green-500';
      case 'planning': return 'bg-yellow-500';
      case 'published': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ongoing': return <Clock className="w-4 h-4 text-blue-600" />;
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'planning': return <Calendar className="w-4 h-4 text-yellow-600" />;
      case 'published': return <Award className="w-4 h-4 text-purple-600" />;
      default: return <Info className="w-4 h-4 text-gray-600" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <section id="research" className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-background py-20">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-display font-bold text-primary mb-4">
            Ocean Research Hub
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore cutting-edge ocean research projects, scientific discoveries, and collaborative studies 
            that are advancing our understanding of marine ecosystems and ocean science.
          </p>
        </div>

        {/* Tabs for different research views */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6 sm:mb-8">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4">
            <TabsTrigger value="projects" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <BookOpen className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Research Projects</span>
              <span className="sm:hidden">Projects</span>
            </TabsTrigger>
            <TabsTrigger value="publications" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <FileText className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Publications</span>
              <span className="sm:hidden">Papers</span>
            </TabsTrigger>
            <TabsTrigger value="collaborations" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <Users className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Collaborations</span>
              <span className="sm:hidden">Partners</span>
            </TabsTrigger>
            <TabsTrigger value="funding" className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
              <Award className="w-3 h-3 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Funding</span>
              <span className="sm:hidden">Funding</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="projects">
            {/* Search and Filter */}
            <div className="mb-6 sm:mb-8">
              <div className="flex flex-col lg:flex-row gap-3 sm:gap-4 mb-4 sm:mb-6">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <Input
                      placeholder="Search research projects..."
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

            {/* Research Projects Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
              {filteredProjects.map((project) => (
                <Card 
                  key={project.id} 
                  className="shadow-ocean hover:shadow-wave transition-wave group cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  <CardContent className="p-0">
                    <div className="aspect-video bg-gradient-to-br from-blue-100 to-blue-200 rounded-t-lg flex items-center justify-center">
                      <Microscope className="w-16 h-16 text-blue-400" />
                    </div>
                    <div className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="font-semibold text-primary mb-1 line-clamp-2">{project.title}</h3>
                          <p className="text-sm text-muted-foreground">{project.leadResearcher}</p>
                          <p className="text-xs text-muted-foreground">{project.institution}</p>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          {getStatusIcon(project.status)}
                          <Badge 
                            variant="outline" 
                            className={`${getStatusColor(project.status)} text-white border-0 text-xs`}
                          >
                            {project.status}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="space-y-2 mb-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Calendar className="w-4 h-4 text-muted-foreground" />
                          <span>{project.startDate}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="w-4 h-4 text-muted-foreground" />
                          <span>{project.funding}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Target className="w-4 h-4 text-muted-foreground" />
                          <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(project.priority)}`}>
                            {project.priority} priority
                          </span>
                        </div>
                      </div>

                      <div className="mb-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>{project.progress}%</span>
                        </div>
                        <Progress value={project.progress} className="h-2" />
                      </div>

                      <div className="flex flex-wrap gap-1">
                        {project.tags.slice(0, 3).map((tag, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {project.tags.length > 3 && (
                          <Badge variant="secondary" className="text-xs">
                            +{project.tags.length - 3} more
                          </Badge>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="publications">
            <div className="space-y-6">
              <Card className="shadow-ocean">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Recent Publications
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {researchProjects.flatMap(project => project.publications).map((publication, index) => (
                      <div key={index} className="flex items-center justify-between p-4 bg-muted/30 rounded-lg">
                        <div className="flex-1">
                          <h4 className="font-semibold">{publication}</h4>
                          <p className="text-sm text-muted-foreground">Published in peer-reviewed journal</p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <ExternalLink className="w-4 h-4" />
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="collaborations">
            <div className="space-y-6">
              <Card className="shadow-ocean">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="w-5 h-5" />
                    Research Collaborations
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {Array.from(new Set(researchProjects.flatMap(project => project.collaborators))).map((collaborator, index) => (
                      <Card key={index} className="p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Globe className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h4 className="font-semibold text-sm">{collaborator}</h4>
                            <p className="text-xs text-muted-foreground">Research Partner</p>
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="funding">
            <div className="space-y-6">
              <Card className="shadow-ocean">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="w-5 h-5" />
                    Research Funding Overview
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className="text-center p-4 bg-blue-50 rounded-lg">
                      <h3 className="text-2xl font-bold text-blue-600 mb-1">$15.8M</h3>
                      <p className="text-sm text-blue-800">Total Funding</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 rounded-lg">
                      <h3 className="text-2xl font-bold text-green-600 mb-1">12</h3>
                      <p className="text-sm text-green-800">Active Projects</p>
                    </div>
                    <div className="text-center p-4 bg-purple-50 rounded-lg">
                      <h3 className="text-2xl font-bold text-purple-600 mb-1">8</h3>
                      <p className="text-sm text-purple-800">Funding Sources</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>

        {/* Project Detail Modal */}
        {selectedProject && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
              <CardHeader className="flex flex-row items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-2xl mb-2">{selectedProject.title}</CardTitle>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>Lead: {selectedProject.leadResearcher}</span>
                    <span>•</span>
                    <span>{selectedProject.institution}</span>
                    <span>•</span>
                    <span>{selectedProject.funding}</span>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => setSelectedProject(null)}
                >
                  ×
                </Button>
              </CardHeader>
              
              <CardContent className="space-y-6">
                {/* Project Status and Progress */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(selectedProject.status)}
                      <span className="font-medium">Status: </span>
                      <Badge 
                        variant="outline" 
                        className={`${getStatusColor(selectedProject.status)} text-white border-0`}
                      >
                        {selectedProject.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4" />
                      <span className="font-medium">Priority: </span>
                      <span className={`px-2 py-1 rounded text-xs ${getPriorityColor(selectedProject.priority)}`}>
                        {selectedProject.priority}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span className="font-medium">Duration: </span>
                      <span>{selectedProject.startDate} - {selectedProject.endDate || 'Ongoing'}</span>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">Progress</span>
                      <span>{selectedProject.progress}%</span>
                    </div>
                    <Progress value={selectedProject.progress} className="h-3" />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h3 className="font-semibold mb-2">Project Description</h3>
                  <p className="text-muted-foreground">{selectedProject.description}</p>
                </div>

                {/* Objectives */}
                <div>
                  <h3 className="font-semibold mb-2">Research Objectives</h3>
                  <ul className="space-y-1">
                    {selectedProject.objectives.map((objective, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>{objective}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Methodology */}
                <div>
                  <h3 className="font-semibold mb-2">Methodology</h3>
                  <p className="text-muted-foreground">{selectedProject.methodology}</p>
                </div>

                {/* Findings */}
                <div>
                  <h3 className="font-semibold mb-2">Key Findings</h3>
                  <ul className="space-y-1">
                    {selectedProject.findings.map((finding, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary">•</span>
                        <span>{finding}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Impact */}
                <div>
                  <h3 className="font-semibold mb-2">Expected Impact</h3>
                  <p className="text-muted-foreground">{selectedProject.impact}</p>
                </div>

                {/* Collaborators */}
                <div>
                  <h3 className="font-semibold mb-2">Collaborators</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.collaborators.map((collaborator, index) => (
                      <Badge key={index} variant="secondary">
                        {collaborator}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Publications */}
                <div>
                  <h3 className="font-semibold mb-2">Publications</h3>
                  <div className="space-y-2">
                    {selectedProject.publications.map((publication, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                        <span className="text-sm">{publication}</span>
                        <Button variant="outline" size="sm">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <h3 className="font-semibold mb-2">Research Tags</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag, index) => (
                      <Badge key={index} variant="outline">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2 pt-4 border-t">
                  <Button variant="default">
                    <BookOpen className="w-4 h-4 mr-2" />
                    View Full Details
                  </Button>
                  <Button variant="outline">
                    <Share2 className="w-4 h-4 mr-2" />
                    Share Project
                  </Button>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download Report
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Research Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-12">
          <Card className="shadow-ocean">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-1">12</h3>
              <p className="text-muted-foreground">Active Research Projects</p>
            </CardContent>
          </Card>

          <Card className="shadow-ocean">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-1">45</h3>
              <p className="text-muted-foreground">Research Collaborators</p>
            </CardContent>
          </Card>

          <Card className="shadow-ocean">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <Award className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-1">$15.8M</h3>
              <p className="text-muted-foreground">Total Research Funding</p>
            </CardContent>
          </Card>

          <Card className="shadow-ocean">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <FileText className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-1">28</h3>
              <p className="text-muted-foreground">Published Papers</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
