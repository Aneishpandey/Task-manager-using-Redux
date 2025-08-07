"use client"

import { useState } from "react"
import { useDispatch } from "react-redux"
import type { AppDispatch } from "@/lib/store"
import { toggleTask, deleteTask, editTask, setPriority, type Task } from "@/lib/features/taskSlice"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { Pencil, Trash2, Check, X } from "lucide-react"

interface TaskListProps {
  tasks: Task[]
}

export default function TaskList({ tasks }: TaskListProps) {
  const dispatch = useDispatch<AppDispatch>()
  const [editingId, setEditingId] = useState<number | null>(null)
  const [editText, setEditText] = useState("")

  const handleEdit = (task: Task) => {
    setEditingId(task.id)
    setEditText(task.text)
  }

  const handleSaveEdit = (id: number) => {
    if (editText.trim()) {
      dispatch(editTask({ id, text: editText.trim() }))
    }
    setEditingId(null)
    setEditText("")
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditText("")
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "destructive"
      case "medium":
        return "default"
      case "low":
        return "secondary"
      default:
        return "secondary"
    }
  }

  if (tasks.length === 0) {
    return null
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <Card key={task.id} className={`transition-all ${task.completed ? "opacity-60" : ""}`}>
          <CardContent className="p-4">
            <div className="flex items-center gap-4">
              <Checkbox checked={task.completed} onCheckedChange={() => dispatch(toggleTask(task.id))} />

              <div className="flex-1 min-w-0">
                {editingId === task.id ? (
                  <div className="flex gap-2">
                    <Input
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      className="flex-1"
                      onKeyDown={(e) => {
                        if (e.key === "Enter") handleSaveEdit(task.id)
                        if (e.key === "Escape") handleCancelEdit()
                      }}
                      autoFocus
                    />
                    <Button size="sm" onClick={() => handleSaveEdit(task.id)}>
                      <Check className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleCancelEdit}>
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-1">
                    <p className={`font-medium ${task.completed ? "line-through text-gray-500" : ""}`}>{task.text}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {task.category}
                      </Badge>
                      <Badge variant={getPriorityColor(task.priority)} className="text-xs">
                        {task.priority}
                      </Badge>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {!task.completed && editingId !== task.id && (
                  <>
                    <Select
                      value={task.priority}
                      onValueChange={(value: "low" | "medium" | "high") =>
                        dispatch(setPriority({ id: task.id, priority: value }))
                      }
                    >
                      <SelectTrigger className="w-20 h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Med</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button size="sm" variant="outline" onClick={() => handleEdit(task)}>
                      <Pencil className="w-4 h-4" />
                    </Button>
                  </>
                )}
                <Button size="sm" variant="destructive" onClick={() => dispatch(deleteTask(task.id))}>
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
