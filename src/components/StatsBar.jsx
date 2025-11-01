import { Card } from "../components/ui/card";
import { CheckCircle2, Clock, ListTodo } from "lucide-react";

export const StatsBar = ({ stats }) => {
  const completionRate = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 animate-fade-in">
      <Card className="p-6 bg-card border-border hover:shadow-lg transition-smooth">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-primary-light rounded-lg">
            <ListTodo className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">Total Tasks</p>
            <p className="text-3xl font-bold text-foreground">{stats.total}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border hover:shadow-lg transition-smooth">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-warning-light rounded-lg">
            <Clock className="w-6 h-6 text-warning" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">Active</p>
            <p className="text-3xl font-bold text-foreground">{stats.active}</p>
          </div>
        </div>
      </Card>

      <Card className="p-6 bg-card border-border hover:shadow-lg transition-smooth">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-success-light rounded-lg">
            <CheckCircle2 className="w-6 h-6 text-success" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground font-medium">Completed</p>
            <p className="text-3xl font-bold text-foreground">{stats.completed}</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default StatsBar;