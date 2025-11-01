import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail } from 'lucide-react';

const Login = () => {
  const handleGoogleLogin = () => {
    // TODO: Implement Google OAuth login
    console.log('Google login clicked');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/20 via-background to-accent/20 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-2xl animate-fade-in">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="text-5xl">🌾</span>
          </div>
          <CardTitle className="text-3xl font-bold text-primary">
            Welcome to SmartFarm AI
          </CardTitle>
          <CardDescription className="text-base">
            Your Digital Krishi Sathi
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <Button 
              className="w-full h-12 text-lg"
              size="lg"
              onClick={handleGoogleLogin}
            >
              <Mail className="mr-2 h-5 w-5" />
              Sign in with Google
            </Button>
          </div>
          
          <div className="text-center text-sm text-muted-foreground">
            <p>By signing in, you agree to our</p>
            <p className="font-medium">Terms of Service & Privacy Policy</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
