# AquaLens - Ocean Data Dashboard & Research Platform

## 🌊 Overview

**AquaLens** is a comprehensive ocean monitoring and research platform that combines real-time ocean data visualization with AI-powered chat assistance. Built with modern web technologies, it provides an immersive experience for exploring ocean science, marine life, and environmental data through beautiful, interactive dashboards.

## ✨ Key Features

### 🎯 **Unified Dashboard**
- **Real-time Ocean Metrics**: Global temperature, sea level rise, marine biodiversity index, and active monitoring stations
- **Interactive Data Visualization**: Dynamic charts and graphs for temperature, salinity, and other ocean parameters
- **AI-Powered Chat Interface**: Intelligent assistant for ocean science questions and data exploration
- **Multi-dataset Support**: Temperature, salinity, pressure, and biodiversity data visualization

### 🗺️ **ARGO Float Monitoring**
- **Global Float Network**: Real-time tracking of ARGO profiling floats worldwide
- **Live Data Updates**: Temperature, salinity, and pressure measurements from active floats
- **Regional Analysis**: Ocean data segmented by geographical regions
- **Status Monitoring**: Active, inactive, and maintenance status of monitoring equipment

### 🐠 **Marine Life Explorer**
- **Species Database**: Comprehensive marine species information with scientific names
- **Conservation Status**: IUCN Red List classifications and conservation efforts
- **Habitat Information**: Geographic distribution and environmental requirements
- **Interactive Search**: Advanced filtering and search capabilities

### 🔬 **Research Platform**
- **Scientific Publications**: Access to ocean research papers and studies
- **Data Export**: Download capabilities for research and analysis
- **Collaborative Tools**: Research sharing and collaboration features
- **Educational Resources**: Learning materials and ocean science education

### 🎨 **Immersive Experience**
- **Ocean Video Background**: High-quality underwater video backgrounds
- **Ambient Sounds**: Ocean soundscapes for enhanced user experience
- **Floating Ocean Facts**: Educational content with rotating ocean facts
- **Responsive Design**: Optimized for desktop, tablet, and mobile devices

## 🛠️ Technology Stack

### **Frontend Framework**
- **React 18** with TypeScript for type-safe development
- **Vite** for fast development and building
- **React Router** for client-side routing

### **UI & Styling**
- **shadcn/ui** component library for consistent design
- **Tailwind CSS** for utility-first styling
- **Radix UI** primitives for accessible components
- **Lucide React** for beautiful icons

### **Data & State Management**
- **TanStack Query** for server state management
- **React Hook Form** with Zod validation
- **Recharts** for data visualization

### **Design System**
- **Ocean-inspired Color Palette**: Deep teals, coral accents, and aquamarine tones
- **Custom Animations**: Bubble effects, wave transitions, and floating elements
- **Responsive Typography**: Inter and Outfit font families
- **Accessibility**: WCAG compliant components

## 📁 Project Structure

```
src/
├── components/           # React components
│   ├── ui/              # shadcn/ui components
│   ├── UnifiedDashboard.tsx    # Main dashboard with chat
│   ├── ArgoDashboard.tsx       # ARGO float monitoring
│   ├── MarineLifePage.tsx      # Marine species explorer
│   ├── ResearchPage.tsx        # Research platform
│   ├── FloatChatHero.tsx       # Hero section
│   ├── BackgroundVideo.tsx     # Video backgrounds
│   └── ...                     # Additional components
├── pages/               # Page components
├── hooks/               # Custom React hooks
├── lib/                 # Utility functions
└── main.tsx            # Application entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd coral-flow-dash-main

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Development Commands

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## 🎨 Design Philosophy

### **Ocean-Inspired Aesthetics**
- **Color Palette**: Deep ocean blues, coral accents, and seafoam greens
- **Typography**: Clean, readable fonts with ocean-themed styling
- **Animations**: Gentle wave effects and floating bubble animations
- **Imagery**: High-quality ocean videos and marine life photography

### **User Experience**
- **Intuitive Navigation**: Clear information architecture
- **Responsive Design**: Seamless experience across all devices
- **Accessibility**: WCAG 2.1 AA compliance
- **Performance**: Optimized loading and smooth interactions

## 📊 Data Sources & Integration

### **Ocean Monitoring**
- Real-time temperature and salinity data
- Sea level rise measurements
- Marine biodiversity indices
- Global monitoring station networks

### **ARGO Float Network**
- Live float positions and status
- Temperature and salinity profiles
- Regional ocean data aggregation
- Historical data trends

### **Marine Life Database**
- Species taxonomy and classification
- Conservation status information
- Habitat and distribution data
- Scientific research integration

## 🔧 Customization

### **Theming**
The application uses a comprehensive design system with CSS custom properties for easy theming:

```css
/* Ocean color palette */
--primary: 195 85% 20%;        /* Deep ocean teal */
--accent: 20 75% 68%;          /* Coral sunset */
--secondary: 180 40% 88%;      /* Soft aquamarine */
```

### **Component Library**
Built on shadcn/ui with custom ocean-themed components:
- Ocean gradient backgrounds
- Wave shadow effects
- Bubble animations
- Marine-themed icons

## 🌍 Environmental Impact

This platform supports ocean conservation and research by:
- **Data Accessibility**: Making ocean data available to researchers and the public
- **Education**: Promoting ocean literacy and environmental awareness
- **Research Support**: Providing tools for scientific analysis and collaboration
- **Conservation**: Highlighting marine biodiversity and conservation efforts

## 📈 Future Enhancements

- **Real-time Data Integration**: Live API connections to ocean monitoring systems
- **Advanced Analytics**: Machine learning-powered ocean trend analysis
- **Collaborative Features**: Multi-user research collaboration tools
- **Mobile App**: Native mobile application for field research
- **API Development**: RESTful API for third-party integrations

## 🤝 Contributing

This project is built with modern web technologies and follows best practices for:
- **Code Quality**: TypeScript for type safety
- **Performance**: Optimized React components and lazy loading
- **Accessibility**: WCAG compliant design
- **Maintainability**: Clean code architecture and documentation

## 📄 License

This project is part of the ocean research and conservation ecosystem, designed to promote environmental awareness and scientific collaboration.

---

**AquaLens** - *Exploring the depths of ocean science through beautiful, interactive technology.* 🌊
