import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  MessageSquare, 
  Send, 
  Plus, 
  History, 
  User, 
  Bell,
  Menu
} from 'lucide-react';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const Chat = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hello! I am your SmartFarm AI assistant. How can I help you today?',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const newMessage: Message = {
      role: 'user',
      content: input,
      timestamp: new Date()
    };
    
    setMessages([...messages, newMessage]);
    setInput('');
    
    // TODO: Send to backend API
    setTimeout(() => {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'I received your message. Backend integration is pending.',
        timestamp: new Date()
      }]);
    }, 1000);
  };

  return (
    <div className="h-screen flex bg-background">
      {/* Sidebar */}
      <aside className={`${sidebarOpen ? 'w-64' : 'w-0'} transition-all duration-300 overflow-hidden bg-sidebar border-r border-sidebar-border flex flex-col`}>
        <div className="p-4 border-b border-sidebar-border">
          <h2 className="text-xl font-bold text-sidebar-foreground flex items-center gap-2">
            <MessageSquare className="text-sidebar-primary" />
            SmartFarm Assistant
          </h2>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <Button variant="outline" className="w-full justify-start">
            <Plus className="mr-2 h-4 w-4" />
            New Chat
          </Button>
          
          <div>
            <h3 className="text-sm font-semibold mb-2 text-sidebar-foreground flex items-center gap-2">
              <History className="h-4 w-4" />
              History
            </h3>
            <div className="space-y-1">
              <Button variant="ghost" className="w-full justify-start text-sm">
                Crop disease query
              </Button>
              <Button variant="ghost" className="w-full justify-start text-sm">
                Weather forecast
              </Button>
            </div>
          </div>
          
          <Button variant="outline" className="w-full justify-start">
            <User className="mr-2 h-4 w-4" />
            Profile
          </Button>
        </div>
        
        <div className="p-4 border-t border-sidebar-border">
          <Card className="bg-accent/20">
            <CardHeader className="p-3">
              <CardTitle className="text-sm flex items-center gap-2">
                <Bell className="h-4 w-4" />
                Alerts & Schemes
              </CardTitle>
            </CardHeader>
            <CardContent className="p-3 pt-0 text-xs">
              <p className="text-muted-foreground">Latest updates from government</p>
            </CardContent>
          </Card>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col">
        <header className="p-4 border-b border-border flex items-center gap-4 bg-card">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu />
          </Button>
          <h1 className="text-xl font-semibold">Chat Assistant</h1>
        </header>
        
        <ScrollArea className="flex-1 p-4">
          <div className="max-w-3xl mx-auto space-y-4">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-4 rounded-lg ${
                    msg.role === 'user'
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-card border border-border'
                  }`}
                >
                  <p>{msg.content}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {msg.timestamp.toLocaleTimeString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t border-border bg-card">
          <div className="max-w-3xl mx-auto flex gap-2">
            <Input
              placeholder="Ask anything about your crops..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1"
            />
            <Button onClick={handleSend}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Chat;
