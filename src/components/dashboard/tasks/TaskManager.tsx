import { TaskFilters } from "./TaskFilters";
import { TaskHeader } from "./TaskHeader";
import { TaskInput } from "./TaskInput";

const TaskManager = () => {
  return (
    <div className=" text-foreground p-8">
        <TaskHeader />
        <TaskInput />
        <TaskFilters/>
    </div>
  );
};

export default TaskManager;