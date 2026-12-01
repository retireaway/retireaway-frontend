import * as Firestore from "firebase/firestore";
import { docRefGet } from "#/lib/api/_firebase/firestore";
import type { Task } from "#/types/workspace/task";

type TaskCreateData = Pick<
  Task,
  "name" | "description" | "stage" | "priority"
> & {
  readonly specialists?: readonly string[];
};

export async function create(
  profileId: string,
  planId: string,
  data: TaskCreateData,
): Promise<Task> {
  const profileRef = docRefGet("profiles", profileId);
  const timestamp = Temporal.Now.instant().toString();
  const id = crypto.randomUUID();
  const { name, description, stage, priority, specialists = [] } = data;

  const task: Task = {
    id,
    name,
    description,
    stage,
    status: "Todo",
    priority,
    specialists,
    createdAt: timestamp,
    updatedAt: timestamp,
  };

  await Firestore.updateDoc(profileRef, {
    updatedAt: timestamp,
    [`plans.${planId}.updatedAt`]: timestamp,
    [`plans.${planId}.tasks.${id}`]: task,
  });

  return task;
}

type TaskUpdateData = Partial<
  Pick<Task, "name" | "description" | "priority" | "status">
>;

export async function update(
  profileId: string,
  planId: string,
  taskId: string,
  data: TaskUpdateData,
): Promise<void> {
  const profileRef = docRefGet("profiles", profileId);
  const timestamp = Temporal.Now.instant().toString();
  const prefix = `plans.${planId}.tasks.${taskId}`;
  const { name, description, priority, status } = data;

  await Firestore.updateDoc(profileRef, {
    updatedAt: timestamp,
    [`plans.${planId}.updatedAt`]: timestamp,
    [`${prefix}.updatedAt`]: timestamp,
    [`${prefix}.name`]: name,
    [`${prefix}.description`]: description,
    [`${prefix}.priority`]: priority,
    [`${prefix}.status`]: status,
  });
}

export async function remove(
  profileId: string,
  planId: string,
  taskId: string,
): Promise<void> {
  const profileRef = docRefGet("profiles", profileId);
  const timestamp = Temporal.Now.instant().toString();

  await Firestore.updateDoc(profileRef, {
    updatedAt: timestamp,
    [`plans.${planId}.updatedAt`]: timestamp,
    [`plans.${planId}.tasks.${taskId}`]: Firestore.deleteField(),
  });
}
