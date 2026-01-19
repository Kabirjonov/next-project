import TaskManager from "@/components/dashboard/tasks/TaskManager";
import TaskBody from "@/components/dashboard/tasks/TaskBody";
import GlobalHeader from "@/components/dashboard/globalHeader";

export default function Task() {
  return (
    <GlobalHeader>
      <TaskBody />
    </GlobalHeader>
  );
}
