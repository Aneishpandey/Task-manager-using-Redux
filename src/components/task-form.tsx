"use client";

import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addTask } from "@/lib/features/taskSlice";
import type { AppDispatch } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Plus } from "lucide-react";


// Define form data type
type TaskFormData = {
  text: string;
  category: string;
  priority: "low" | "medium" | "high";
  description: string;
};

export default function TaskForm() {
  const dispatch = useDispatch<AppDispatch>();
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<TaskFormData>({
    defaultValues: {
      text: "",
      category: "",
      priority: "medium",
    },
  });

  const priority = watch("priority");

  const onSubmit = (data: TaskFormData) => {
    dispatch(
      addTask({
        text: data.text.trim(),
        completed: false,
        priority: data.priority,
        category: data.category.trim(),
        description: data.description.trim(),
      })
    );
    reset(); // reset the form after submission
  };

  return (
    <Card className="border-dashed">
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              placeholder="Enter a new task..."
              {...register("text", { required: true })}
              className="flex-1"
            />
            <Input
              placeholder="Category (e.g., Work, Personal)"
              {...register("category", { required: true })}
              className="sm:w-48"
            />

            <Select
              value={priority}
              onValueChange={(value) =>
                setValue("priority", value as "low" | "medium" | "high")
              }
            >
              <SelectTrigger className="sm:w-32">
                <SelectValue placeholder="Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="low">Low</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="high">High</SelectItem>
              </SelectContent>
            </Select>

            <Button type="submit" className="sm:w-auto">
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </div>

          {/* Optional: show errors */}
          {(errors.text || errors.category) && (
            <p className="text-red-500 text-sm">All fields are required.</p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
