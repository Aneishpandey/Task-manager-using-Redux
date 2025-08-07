// ✅ Basic version without shadcn/ui (for your local setup)
"use client"

import { useSelector, useDispatch } from "react-redux"
import type { RootState, AppDispatch } from "@/lib/store"
import { setFilter, setSearchItem, clearCompleted } from "@/lib/features/taskSlice"
import TaskForm from "../task-form"
import TaskList from "../task-list"
import TaskStats from "../task-stats"


export default function TaskManager() {
  const dispatch = useDispatch<AppDispatch>()
  const { tasks, filter, searchItem } = useSelector((state: RootState) => state.tasks)

  const filteredTasks = tasks.filter((task) => {
    const matchesFilter =
      filter === "all" || (filter === "completed" && task.completed) || (filter === "pending" && !task.completed)

    const matchesSearch =
      task.text.toLowerCase().includes(searchItem.toLowerCase()) ||
      task.category.toLowerCase().includes(searchItem.toLowerCase())

    return matchesFilter && matchesSearch
  })

  const completedCount = tasks.filter((task) => task.completed).length

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Stats Overview */}
      <TaskStats />

      {/* Main Task Interface */}
      <div className="bg-white rounded-lg shadow-md">
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Task Management</h2>
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">{tasks.length} total tasks</span>
          </div>
        </div>
        <div className="p-6 space-y-6">
          {/* Add New Task */}
          <TaskForm />

          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Search tasks or categories..."
              value={searchItem}
              onChange={(e) => dispatch(setSearchItem(e.target.value))}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-2">
              <button
                onClick={() => dispatch(setFilter("all"))}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  filter === "all" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                All ({tasks.length})
              </button>
              <button
                onClick={() => dispatch(setFilter("pending"))}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  filter === "pending" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Pending ({tasks.length - completedCount})
              </button>
              <button
                onClick={() => dispatch(setFilter("completed"))}
                className={`px-4 py-2 rounded-md text-sm font-medium ${
                  filter === "completed" ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Done ({completedCount})
              </button>
            </div>
          </div>

          {/* Clear Completed Button */}
          {completedCount > 0 && (
            <div className="flex justify-end">
              <button
                onClick={() => dispatch(clearCompleted())}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
              >
                Clear Completed ({completedCount})
              </button>
            </div>
          )}

          {/* Task List */}
          <TaskList tasks={filteredTasks} />

          {/* Empty State */}
          {filteredTasks.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              {searchItem ? "No tasks match your search." : "No tasks found."}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
