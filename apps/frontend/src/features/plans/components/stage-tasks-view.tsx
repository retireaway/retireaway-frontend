import * as Lucide from "lucide-react";
import { Button } from "#/components/ui/button";
import { EmptyState } from "#/components/ui/empty-state";
import { PageHeader } from "#/components/ui/page-header";
import { TaskRow } from "#/features/plans/components/task-row";
import type { Task, TaskStage } from "#/types/workspace";
import { getStageMetadata } from "#/utils/plan-stages";
import { compareTasksByUrgency } from "#/utils/task-deadline";

export function StageTasksView({
  stage,
  tasks,
  onSelectTask,
  onCreateTask,
}: {
  readonly stage: TaskStage;
  readonly tasks: readonly Task[];
  readonly onSelectTask: (taskId: string) => void;
  readonly onCreateTask: () => void;
}) {
  const metadata = getStageMetadata(stage);
  const stageTasks = tasks
    .filter((task) => task.stage === stage)
    .toSorted(compareTasksByUrgency);

  return (
    <div>
      <PageHeader.Root className="border-b-0 pb-0">
        <PageHeader.Heading>
          <PageHeader.Title>{metadata.name}</PageHeader.Title>
          <PageHeader.Description className="mt-3 font-roboto-mono text-xs">
            {metadata.description}
          </PageHeader.Description>
        </PageHeader.Heading>
        <PageHeader.Actions>
          <Button variant="primary" onClick={onCreateTask}>
            <Lucide.Plus className="size-3.5" />
            New Task
          </Button>
        </PageHeader.Actions>
      </PageHeader.Root>

      <div className="mt-8">
        {stageTasks.length === 0 ? (
          <EmptyState.Root>
            <EmptyState.Description className="font-roboto-mono">
              No tasks in {metadata.name} yet.
            </EmptyState.Description>
            <EmptyState.Actions>
              <Button variant="primary" size="sm" onClick={onCreateTask}>
                <Lucide.Plus className="size-3.5" />
                Add first task
              </Button>
            </EmptyState.Actions>
          </EmptyState.Root>
        ) : (
          <div className="flex flex-col">
            {stageTasks.map((task) => (
              <TaskRow key={task.id} task={task} onSelect={onSelectTask} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
