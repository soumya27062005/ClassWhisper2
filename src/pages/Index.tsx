import { Button } from "@/components/ui/button";
import { HeroButton } from "@/components/ui/button-variants";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Brain, Users, Sparkles, BookOpen, Award } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Learning",
      description: "Get instant help with your doubts through our intelligent AI assistant"
    },
    {
      icon: Users,
      title: "Collaborative Platform",
      description: "Connect with teachers, students, and parents in one seamless ecosystem"
    },
    {
      icon: BookOpen,
      title: "Smart Assignments",
      description: "Track your progress with intelligent assignment management"
    },
    {
      icon: Award,
      title: "Gamified Experience",
      description: "Earn badges, XP, and climb leaderboards while you learn"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40 backdrop-blur-md fixed top-0 w-full z-50 bg-background/80">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-gradient">Class Whisper</span>
          </div>
          <div className="flex gap-4">
            <Button variant="ghost" onClick={() => navigate('/auth')}>
              Sign In
            </Button>
            <HeroButton onClick={() => navigate('/auth')}>
              Get Started
            </HeroButton>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 gradient-card opacity-50" />
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Sparkles className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium text-primary">AI-Powered Education</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Learn Smarter,
                <br />
                <span className="text-gradient">Not Harder</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-xl">
                Class Whisper is your complete EdTech ecosystem connecting students, teachers, and parents with AI-powered learning tools.
              </p>
              <div className="flex gap-4">
                <HeroButton size="lg" onClick={() => navigate('/auth')}>
                  Start Learning Free
                </HeroButton>
                <Button variant="outline" size="lg">
                  Watch Demo
                </Button>
              </div>
              <div className="flex gap-8 pt-4">
                <div>
                  <div className="text-3xl font-bold text-primary">10K+</div>
                  <div className="text-sm text-muted-foreground">Active Students</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">500+</div>
                  <div className="text-sm text-muted-foreground">Teachers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-primary">95%</div>
                  <div className="text-sm text-muted-foreground">Satisfaction</div>
                </div>
              </div>
            </div>
            <div className="relative animate-slide-up">
              <div className="absolute inset-0 gradient-primary opacity-20 blur-3xl rounded-full" />
              <img 
                src={heroImage} 
                alt="Students learning with AI" 
                className="relative rounded-2xl shadow-2xl border border-border/50"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold">
              Everything You Need to <span className="text-gradient">Excel</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A comprehensive platform designed for modern education
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                className="glass-card p-6 rounded-2xl hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:shadow-glow transition-all">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="glass-card rounded-3xl p-12 text-center space-y-6 relative overflow-hidden">
            <div className="absolute inset-0 gradient-primary opacity-5" />
            <h2 className="text-4xl md:text-5xl font-bold relative z-10">
              Ready to Transform Your Learning?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto relative z-10">
              Join thousands of students and teachers already using Class Whisper
            </p>
            <div className="relative z-10">
              <HeroButton size="lg" onClick={() => navigate('/auth')}>
                Get Started Today
              </HeroButton>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8 px-4">
        <div className="container mx-auto text-center text-muted-foreground">
          <p>© 2024 Class Whisper. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
