import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// This defines what each tasks look like
export interface Task {
  id: number;
  text: string;
  completed: boolean;
  priority: "low" | "medium" | "high";
  category: string;
  description: string;
  
  
}

// this defines the entire slice of the state for each tasks
interface TaskState {
  tasks: Task[];
  filter: "all" | "completed" | "pending";
  searchItem: string;
  
}

// here i am giveing some default Task and default filter values
const initialState: TaskState = {
  tasks: [
    {
      id: 1,
      text: "Learn Redux Basics",
      completed: false,
      priority: "high",
      category: "Learning",
      description: ""
    },
    {
      id: 2,
      text: "Build a todo App",
      completed: true,
      priority: "medium",
      category: "Project",
      description: ""
    },
    {
      id: 3,
      text: "Practice Redux Toolkint",
      completed: true,
      priority: "low",
      category: "Learning",
      description: ""
    },
  ],
  filter: "all",
  searchItem: "",
};

const taskSlice = createSlice({
  //createslice function creates a small piece of global state
  name: "tasks", //just a name for this slice
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<Omit<Task, "id">>) => {
      const newTask: Task = {
        id: Date.now(), //create the unique id using current time
        ...action.payload, //copy titile and description from action
      };
      state.tasks.push(newTask); //this line simply add new tasks to the task array
    },

    //this is used to mark task as completed or not completed
    toggleTask: (state, action: PayloadAction<number>) => {
      //state: the current state which includes the list of tasks
      //action: a Redux action that carries a number (id of the task we want to toogle )
      const task = state.tasks.find((task) => task.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
    },

    deleteTask: (state, action: PayloadAction<number>) => {
      //.filter goes through all the tasks and returns a new list that do not match the given id
      state.tasks = state.tasks.filter((task) => task.id != action.payload);
    },

    editTask: (state, action: PayloadAction<{ id: number; text: string }>) => {
      const task = state.tasks.find((task) => task.id === action.payload.id);
      if (task) {
        task.text = action.payload.text;
      }
    },

    setPriority: (
      state,
      action: PayloadAction<{ id: number; priority: "low" | "medium" | "high" }>
    ) => {
      const task = state.tasks.find((task) => task.id === action.payload.id);
      if (task) {
        task.priority = action.payload.priority;
      }
    },

    setFilter: (
      state,
      action: PayloadAction<"all" | "completed" | "pending">
    ) => {
      state.filter = action.payload;
    },

    setSearchItem: (state, action: PayloadAction<string>) => {
      state.searchItem = action.payload;
    },

    clearCompleted: (state) => {
      state.tasks = state.tasks.filter((task) => !task.completed);
    },
  },
});

export const {
  addTask,
  toggleTask,
  deleteTask,
  editTask,
  setPriority,
  setFilter,
  setSearchItem,
  clearCompleted,
} = taskSlice.actions;
export default taskSlice.reducer;
