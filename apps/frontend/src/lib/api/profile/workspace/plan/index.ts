import * as Firestore from "firebase/firestore";
import { docRefGet } from "#/lib/api/_firebase/firestore";
import type { Plan } from "#/types/workspace/plan";
import type { Task, TaskDefault } from "#/types/workspace/task";

export async function create(
  profileId: string,
  metadata: Pick<Plan, "name" | "country">,
  defaultTasks: readonly TaskDefault[] = [],
): Promise<Plan> {
  const profileRef = docRefGet("profiles", profileId);
  const timestamp = Temporal.Now.instant().toString();
  const createdAt = timestamp;
  const updatedAt = timestamp;

  const entries = defaultTasks.map((task): readonly [string, Task] => {
    const id = crypto.randomUUID();
    const status = "Todo";
    const { name, description, stage, priority, specialists } = task;
    return [
      id,
      {
        id,
        name,
        description,
        stage,
        status,
        priority,
        specialists,
        createdAt,
        updatedAt,
      },
    ];
  });

  const tasks: Readonly<Record<string, Task>> = Object.fromEntries(entries);
  const id = crypto.randomUUID();
  const { country, name } = metadata;
  const plan: Plan = { id, country, name, tasks, createdAt, updatedAt };

  await Firestore.updateDoc(profileRef, {
    updatedAt: timestamp,
    [`plans.${id}`]: plan,
  });

  return plan;
}

type PlanUpdateData = Partial<Pick<Plan, "name">>;

export async function update(
  profileId: string,
  planId: string,
  data: PlanUpdateData,
): Promise<void> {
  const profileRef = docRefGet("profiles", profileId);
  const timestamp = Temporal.Now.instant().toString();
  const { name } = data;

  await Firestore.updateDoc(profileRef, {
    updatedAt: timestamp,
    [`plans.${planId}.updatedAt`]: timestamp,
    [`plans.${planId}.name`]: name,
  });
}

export async function remove(profileId: string, planId: string): Promise<void> {
  const profileRef = docRefGet("profiles", profileId);

  await Firestore.updateDoc(profileRef, {
    updatedAt: Temporal.Now.instant().toString(),
    [`plans.${planId}`]: Firestore.deleteField(),
  });
}
