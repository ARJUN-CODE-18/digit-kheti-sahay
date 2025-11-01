import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Upload, Camera, ArrowLeft } from 'lucide-react';

const Disease = () => {
  const navigate = useNavigate();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = () => {
    if (!selectedFile) return;
    
    setAnalyzing(true);
    
    // TODO: Send to backend API for disease detection
    setTimeout(() => {
      setAnalyzing(false);
      // Navigate to chat with auto-message
      navigate('/chat', { 
        state: { 
          autoMessage: 'Detected: Leaf spot disease in Paddy crop' 
        } 
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background p-4">
      <div className="container mx-auto max-w-2xl">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-4"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <Card className="shadow-xl">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4">
              <Camera className="w-8 h-8 text-accent" />
            </div>
            <CardTitle className="text-2xl">Disease Predictor</CardTitle>
            <CardDescription>
              Upload a photo of your plant to detect diseases and get treatment recommendations
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-6">
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
              <input
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
              />
              
              {!preview ? (
                <label 
                  htmlFor="file-upload" 
                  className="cursor-pointer space-y-4 block"
                >
                  <Upload className="w-16 h-16 mx-auto text-muted-foreground" />
                  <div>
                    <p className="text-lg font-semibold">Upload your plant image</p>
                    <p className="text-sm text-muted-foreground">
                      Click to browse or drag and drop
                    </p>
                  </div>
                </label>
              ) : (
                <div className="space-y-4">
                  <img 
                    src={preview} 
                    alt="Plant preview" 
                    className="max-h-64 mx-auto rounded-lg"
                  />
                  <Button
                    variant="outline"
                    onClick={() => {
                      setPreview(null);
                      setSelectedFile(null);
                    }}
                  >
                    Choose Different Image
                  </Button>
                </div>
              )}
            </div>

            {selectedFile && (
              <Button
                className="w-full h-12 text-lg"
                onClick={handleAnalyze}
                disabled={analyzing}
              >
                {analyzing ? (
                  <>
                    <div className="animate-spin mr-2 h-5 w-5 border-2 border-white border-t-transparent rounded-full" />
                    Analyzing your plant health...
                  </>
                ) : (
                  <>
                    <Camera className="mr-2 h-5 w-5" />
                    Analyze Plant
                  </>
                )}
              </Button>
            )}

            <div className="text-center text-sm text-muted-foreground">
              <p>Supported formats: JPG, PNG, WEBP</p>
              <p>Maximum file size: 10MB</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Disease;
