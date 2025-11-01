import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import MarqueeText from '@/components/MarqueeText';
import ActionCard from '@/components/ActionCard';
import { 
  Cloud, 
  MapPin, 
  MessageSquare, 
  Scan, 
  Bell, 
  Award,
  User
} from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  const introTexts = [
    "உங்கள் விவசாய நண்பன் – SmartFarm AI",
    "మీ డిజిటల్ వ్యవసాయ సహచరుడు",
    "ನಿಮ್ಮ ಡಿಜಿಟಲ್ ಕೃಷಿ ಸಹಾಯಕ",
    "നിങ്ങളുടെ ഡിജിറ്റൽ കൃഷി പങ്കാളി",
    "Your Smart Agricultural Companion"
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-accent text-primary-foreground p-4 shadow-lg">
        <div className="container mx-auto flex justify-between items-center">
          <h1 className="text-2xl md:text-3xl font-bold">🌾 SmartFarm AI</h1>
          <Button 
            variant="secondary" 
            size="sm"
            onClick={() => navigate('/login')}
          >
            <User className="mr-2 h-4 w-4" />
            Login
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8 space-y-8">
        {/* Hero Section with Marquee */}
        <section className="text-center space-y-4 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">
            SmartFarm AI
          </h2>
          <div className="bg-card rounded-lg shadow-md p-6">
            <MarqueeText texts={introTexts} />
          </div>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Get personalized crop advice, disease detection, and government updates at one place.
          </p>
        </section>

        {/* Weather Card */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Cloud className="text-primary" />
              Weather Forecast
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Button 
              className="w-full"
              onClick={() => {/* Weather modal logic */}}
            >
              <Cloud className="mr-2" />
              Check Weather 🌤️
            </Button>
          </CardContent>
        </Card>

        {/* Location Card */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="text-primary" />
              Your Location
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input placeholder="Enter your district/village..." />
            <Button variant="outline" className="w-full">
              <MapPin className="mr-2" />
              📍 Detect my location
            </Button>
          </CardContent>
        </Card>

        {/* Announcements Card */}
        <Card className="shadow-lg hover:shadow-xl transition-shadow bg-accent/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="text-accent" />
              Announcements 📢
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button 
              variant="secondary" 
              className="w-full"
              onClick={() => {/* Alerts modal logic */}}
            >
              View Government Alerts
            </Button>
            <Button 
              variant="outline" 
              className="w-full"
              onClick={() => {/* Schemes modal logic */}}
            >
              <Award className="mr-2" />
              View Government Schemes
            </Button>
          </CardContent>
        </Card>

        {/* Main Action Cards */}
        <section className="grid md:grid-cols-2 gap-6 mt-8">
          <ActionCard
            icon={MessageSquare}
            title="Chat Assistant"
            description="Get instant answers to your farming questions with AI-powered assistance"
            onClick={() => navigate('/chat')}
            gradient
          />
          <ActionCard
            icon={Scan}
            title="Disease Predictor"
            description="Upload plant images to detect diseases and get treatment recommendations"
            onClick={() => navigate('/disease')}
          />
        </section>
      </div>
    </div>
  );
};

export default Home;
