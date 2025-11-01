import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Checkbox } from "../components/ui/checkbox";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Trash2,
  Edit2,
  Calendar,
  Tag,
  Flag,
  MoreVertical,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../components/ui/dropdown-menu";
import { toast } from "sonner";

const categoryColors = {
  personal: "bg-primary-light text-primary",
  work: "bg-warning-light text-warning",
  shopping: "bg-accent-light text-accent",
  health: "bg-success-light text-success",
  learning: "bg-secondary-light text-secondary",
};

const priorityConfig = {
  high: { color: "bg-destructive-light text-destructive", icon: "!!!" },
  medium: { color: "bg-warning-light text-warning", icon: "!!" },
  low: { color: "bg-primary-light text-primary", icon: "!" },
};

export const TaskItem = ({ task, onToggle, onDelete, onUpdate }) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editedTask, setEditedTask] = useState(task);

  const handleSaveEdit = () => {
    if (!editedTask.title.trim()) {
      toast.error("Task title cannot be empty");
      return;
    }
    onUpdate(editedTask);
    setIsEditDialogOpen(false);
    toast.success("Task updated successfully!");
  };

  const formatDate = (dateString) => {
    if (!dateString) return null;
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  };

  const isOverdue = () => {
    if (!task.dueDate || task.completed) return false;
    return new Date(task.dueDate) < new Date();
  };

  return (
    <>
      <Card
        className={`p-4 bg-card border-border hover:shadow-lg transition-smooth group ${
          task.completed ? "opacity-60" : ""
        }`}
      >
        <div className="flex items-start gap-4">
          <div className="pt-1">
            <Checkbox
              checked={task.completed}
              onCheckedChange={onToggle}
              className="w-5 h-5"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-2">
              <h3
                className={`text-base font-semibold text-foreground ${
                  task.completed ? "line-through" : ""
                }`}
              >
                {task.title}
              </h3>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="opacity-0 group-hover:opacity-100 transition-smooth h-8 w-8 p-0"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setIsEditDialogOpen(true)}>
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={onDelete} className="text-destructive">
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {task.description && (
              <p className="text-sm text-muted-foreground mb-3">
                {task.description}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="secondary"
                className={`${categoryColors[task.category] || categoryColors.personal} font-medium`}
              >
                <Tag className="w-3 h-3 mr-1" />
                {task.category}
              </Badge>

              {task.priority && (
                <Badge
                  variant="secondary"
                  className={`${priorityConfig[task.priority].color} font-medium`}
                >
                  <Flag className="w-3 h-3 mr-1" />
                  {task.priority}
                </Badge>
              )}

              {task.dueDate && (
                <Badge
                  variant="outline"
                  className={`font-medium ${
                    isOverdue()
                      ? "border-destructive text-destructive"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  <Calendar className="w-3 h-3 mr-1" />
                  {formatDate(task.dueDate)}
                  {isOverdue() && " (Overdue)"}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </Card>

      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Edit Task</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div>
              <Label htmlFor="edit-title" className="text-sm font-medium mb-2 block">
                Title
              </Label>
              <Input
                id="edit-title"
                value={editedTask.title}
                onChange={(e) =>
                  setEditedTask({ ...editedTask, title: e.target.value })
                }
              />
            </div>

            <div>
              <Label htmlFor="edit-description" className="text-sm font-medium mb-2 block">
                Description
              </Label>
              <Textarea
                id="edit-description"
                value={editedTask.description || ""}
                onChange={(e) =>
                  setEditedTask({ ...editedTask, description: e.target.value })
                }
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="edit-category" className="text-sm font-medium mb-2 block">
                  Category
                </Label>
                <Select
                  value={editedTask.category}
                  onValueChange={(value) =>
                    setEditedTask({ ...editedTask, category: value })
                  }
                >
                  <SelectTrigger id="edit-category">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="personal">Personal</SelectItem>
                    <SelectItem value="work">Work</SelectItem>
                    <SelectItem value="shopping">Shopping</SelectItem>
                    <SelectItem value="health">Health</SelectItem>
                    <SelectItem value="learning">Learning</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="edit-priority" className="text-sm font-medium mb-2 block">
                  Priority
                </Label>
                <Select
                  value={editedTask.priority}
                  onValueChange={(value) =>
                    setEditedTask({ ...editedTask, priority: value })
                  }
                >
                  <SelectTrigger id="edit-priority">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="edit-dueDate" className="text-sm font-medium mb-2 block">
                Due Date
              </Label>
              <Input
                id="edit-dueDate"
                type="date"
                value={editedTask.dueDate || ""}
                onChange={(e) =>
                  setEditedTask({ ...editedTask, dueDate: e.target.value })
                }
                min={new Date().toISOString().split("T")[0]}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleSaveEdit}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TaskItem;