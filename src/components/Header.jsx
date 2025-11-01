import { CheckCircle2 } from "lucide-react";

export const Header = ({ stats }) => {
  return (
    <div className="text-center mb-8 animate-slide-in-down">
      <div className="flex items-center justify-center gap-3 mb-4">
        <div className="relative">
          <div className="absolute inset-0 bg-primary blur-xl opacity-50 rounded-full"></div>
          <CheckCircle2 className="w-12 h-12 text-primary relative z-10" strokeWidth={2.5} />
        </div>
        <h1 className="text-5xl md:text-6xl font-display font-bold text-foreground">
          TaskFlow
        </h1>
      </div>
      <p className="text-muted-foreground text-lg">
        Modern task management for productive teams
      </p>
    </div>
  );
};

export default Header;