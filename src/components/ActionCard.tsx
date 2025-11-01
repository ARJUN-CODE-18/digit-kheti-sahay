import { Card, CardContent } from '@/components/ui/card';
import { LucideIcon } from 'lucide-react';

interface ActionCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  onClick: () => void;
  gradient?: boolean;
}

const ActionCard = ({ icon: Icon, title, description, onClick, gradient }: ActionCardProps) => {
  return (
    <Card 
      className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg ${
        gradient ? 'bg-gradient-to-br from-primary to-accent text-primary-foreground' : ''
      }`}
      onClick={onClick}
    >
      <CardContent className="p-6 flex flex-col items-center text-center space-y-4">
        <div className={`p-4 rounded-full ${gradient ? 'bg-white/20' : 'bg-primary/10'}`}>
          <Icon className={`w-12 h-12 ${gradient ? 'text-white' : 'text-primary'}`} />
        </div>
        <div>
          <h3 className={`text-xl font-bold mb-2 ${gradient ? 'text-white' : 'text-foreground'}`}>
            {title}
          </h3>
          <p className={`text-sm ${gradient ? 'text-white/90' : 'text-muted-foreground'}`}>
            {description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default ActionCard;
