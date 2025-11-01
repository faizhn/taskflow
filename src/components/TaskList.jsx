import TaskItem from "../components/TaskItem";
import { Card } from "../components/ui/card";
import { CheckCircle2 } from "lucide-react";

export const TaskList = ({ tasks, onToggleTask, onDeleteTask, onUpdateTask }) => {
  if (tasks.length === 0) {
    return (
      <Card className="p-12 text-center bg-card border-border animate-fade-in">
        <div className="flex flex-col items-center gap-4">
          <div className="p-4 bg-muted rounded-full">
            <CheckCircle2 className="w-12 h-12 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              No tasks found
            </h3>
            <p className="text-muted-foreground">
              Add your first task to get started!
            </p>
          </div>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task, index) => (
        <div
          key={task.id}
          className="animate-slide-in-up"
          style={{ animationDelay: `${index * 0.05}s` }}
        >
          <TaskItem
            task={task}
            onToggle={() => onToggleTask(task.id)}
            onDelete={() => onDeleteTask(task.id)}
            onUpdate={(updatedTask) => onUpdateTask(task.id, updatedTask)}
          />
        </div>
      ))}
    </div>
  );
};

export default TaskList;