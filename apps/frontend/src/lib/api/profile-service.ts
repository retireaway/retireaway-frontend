import * as Context from "effect/Context";
import * as DateTime from "effect/DateTime";
import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as Firestore from "firebase/firestore";
import { encodeMatchCriteriaPartial } from "#/lib/codecs/matchmaker-codec";
import { encodeProfile } from "#/lib/codecs/profile-codec";
import {
  FirebaseClient,
  type FirebaseClientShape,
} from "#/lib/firebase-client";
import { ProfileError } from "#/types/errors";
import {
  createEmptyMatchCriteria,
  type MatchCriteria,
} from "#/types/match-criteria";
import type {
  Profile,
  ProfileFormFields,
  SavedKind,
  SavedMetadata,
} from "#/types/profile";
import type {
  Plan,
  Task,
  TaskAttachment,
  TaskDefault,
} from "#/types/workspace";
import { assertNonEmptyString, assertNonNegativeFinite } from "#/utils/assert";

export type TaskCreateInput = Pick<
  Task,
  "name" | "description" | "stage" | "priority"
> & {
  readonly category?: Task["category"] | undefined;
  readonly deadline?: string | undefined;
  readonly specialists?: readonly string[] | undefined;
};

export type TaskUpdateInput = Partial<
  Pick<Task, "name" | "description" | "priority" | "status">
> & {
  readonly category?: Task["category"] | null | undefined;
  readonly deadline?: string | null | undefined;
};

export type TaskAttachmentInput = Pick<
  TaskAttachment,
  "title" | "body" | "tags" | "links"
>;

export type TaskAttachmentTarget = {
  readonly profileId: string;
  readonly planId: string;
  readonly taskId: string;
};

export type ProfileServiceShape = {
  readonly createProfile: (
    profileId: string,
    fields: ProfileFormFields,
  ) => Effect.Effect<Profile, ProfileError>;
  readonly updateProfile: (
    profileId: string,
    fields: Partial<ProfileFormFields>,
  ) => Effect.Effect<void, ProfileError>;
  readonly createSaved: (
    profileId: string,
    itemId: string,
    kind: SavedKind,
  ) => Effect.Effect<SavedMetadata, ProfileError>;
  readonly removeSaved: (
    profileId: string,
    itemId: string,
  ) => Effect.Effect<void, ProfileError>;
  readonly updateMatchmaker: (
    profileId: string,
    criteria: Partial<MatchCriteria>,
  ) => Effect.Effect<void, ProfileError>;
  readonly createPlan: (
    profileId: string,
    metadata: Pick<Plan, "name" | "country">,
    defaultTasks?: readonly TaskDefault[],
  ) => Effect.Effect<Plan, ProfileError>;
  readonly updatePlan: (
    profileId: string,
    planId: string,
    fields: Partial<Pick<Plan, "name">>,
  ) => Effect.Effect<void, ProfileError>;
  readonly removePlan: (
    profileId: string,
    planId: string,
  ) => Effect.Effect<void, ProfileError>;
  readonly createTask: (
    profileId: string,
    planId: string,
    input: TaskCreateInput,
  ) => Effect.Effect<Task, ProfileError>;
  readonly updateTask: (
    profileId: string,
    planId: string,
    taskId: string,
    fields: TaskUpdateInput,
  ) => Effect.Effect<void, ProfileError>;
  readonly removeTask: (
    profileId: string,
    planId: string,
    taskId: string,
  ) => Effect.Effect<void, ProfileError>;
  readonly createTaskAttachment: (
    target: TaskAttachmentTarget,
    input: TaskAttachmentInput,
  ) => Effect.Effect<TaskAttachment, ProfileError>;
  readonly updateTaskAttachment: (
    target: TaskAttachmentTarget & { readonly attachmentId: string },
    input: TaskAttachmentInput,
  ) => Effect.Effect<void, ProfileError>;
  readonly removeTaskAttachment: (
    target: TaskAttachmentTarget & { readonly attachmentId: string },
  ) => Effect.Effect<void, ProfileError>;
};

export class ProfileService extends Context.Service<
  ProfileService,
  ProfileServiceShape
>()("retireaway/lib/ProfileService") {}

function currentIsoTimestampEffect(): Effect.Effect<string> {
  return DateTime.now.pipe(Effect.map(DateTime.formatIso));
}

function writeFirestoreUpdate(
  ref: Firestore.DocumentReference,
  operation: ProfileError["operation"],
  message: string,
  payload: Firestore.UpdateData<Firestore.DocumentData>,
): Effect.Effect<void, ProfileError> {
  return Effect.tryPromise({
    try: async () => Firestore.updateDoc(ref, payload),
    catch: (cause) => new ProfileError({ operation, message, cause }),
  });
}

function makeCreateProfile(
  firebase: FirebaseClientShape,
  profileId: string,
  fields: ProfileFormFields,
): Effect.Effect<Profile, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  assertNonEmptyString(fields.name, "profile name");
  assertNonNegativeFinite(fields.expenditure, "profile expenditure");
  assertNonNegativeFinite(fields.savings, "profile savings");

  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) => {
      const profile: Profile = {
        ...fields,
        plans: {},
        saved: {},
        matchmaker: createEmptyMatchCriteria(),
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      return Effect.tryPromise({
        try: async () =>
          Firestore.setDoc(
            firebase.profileDocRef(profileId),
            encodeProfile(profile),
          ),
        catch: (cause) =>
          new ProfileError({
            operation: "ProfileCreate",
            message: "Unable to create profile record.",
            cause,
          }),
      }).pipe(Effect.as(profile));
    }),
  );
}

function makeUpdateProfile(
  firebase: FirebaseClientShape,
  profileId: string,
  fields: Partial<ProfileFormFields>,
): Effect.Effect<void, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) =>
      writeFirestoreUpdate(
        firebase.profileDocRef(profileId),
        "ProfileUpdate",
        "Unable to save profile updates.",
        {
          name: fields.name,
          age: fields.age,
          country: fields.country,
          married: fields.married,
          expenditure: fields.expenditure,
          savings: fields.savings,
          updatedAt: timestamp,
        },
      ),
    ),
  );
}

function makeCreatePlan(
  firebase: FirebaseClientShape,
  profileId: string,
  metadata: Pick<Plan, "name" | "country">,
  defaultTasks: readonly TaskDefault[] = [],
): Effect.Effect<Plan, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  assertNonEmptyString(metadata.name, "plan name");
  assertNonEmptyString(metadata.country, "plan country");

  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) => {
      const taskEntries = defaultTasks.map((item): readonly [string, Task] => {
        const id = crypto.randomUUID();
        return [
          id,
          {
            id,
            name: item.name,
            description: item.description,
            stage: item.stage,
            status: "Todo",
            priority: item.priority,
            ...(typeof item.category === "string" && {
              category: item.category,
            }),
            specialists: item.specialists,
            createdAt: timestamp,
            updatedAt: timestamp,
          },
        ];
      });

      const planId = crypto.randomUUID();
      const plan: Plan = {
        id: planId,
        country: metadata.country,
        name: metadata.name,
        tasks: Object.fromEntries(taskEntries),
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      return writeFirestoreUpdate(
        firebase.profileDocRef(profileId),
        "PlanCreate",
        "Unable to create relocation plan.",
        {
          updatedAt: timestamp,
          [`plans.${planId}`]: plan,
        },
      ).pipe(Effect.as(plan));
    }),
  );
}

function makeCreateTask(
  firebase: FirebaseClientShape,
  profileId: string,
  planId: string,
  input: TaskCreateInput,
): Effect.Effect<Task, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  assertNonEmptyString(planId, "planId");
  assertNonEmptyString(input.name, "task name");

  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) => {
      const taskId = crypto.randomUUID();
      const task: Task = {
        id: taskId,
        name: input.name,
        description: input.description,
        stage: input.stage,
        status: "Todo",
        priority: input.priority,
        ...(typeof input.category === "string" && { category: input.category }),
        ...(typeof input.deadline === "string" && { deadline: input.deadline }),
        specialists: input.specialists ?? [],
        createdAt: timestamp,
        updatedAt: timestamp,
      };

      return writeFirestoreUpdate(
        firebase.profileDocRef(profileId),
        "TaskCreate",
        "Unable to create task.",
        {
          updatedAt: timestamp,
          [`plans.${planId}.updatedAt`]: timestamp,
          [`plans.${planId}.tasks.${taskId}`]: task,
        },
      ).pipe(Effect.as(task));
    }),
  );
}

function makeCreateSaved(
  firebase: FirebaseClientShape,
  profileId: string,
  itemId: string,
  kind: SavedKind,
): Effect.Effect<SavedMetadata, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  assertNonEmptyString(itemId, "itemId");
  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) => {
      const metadata: SavedMetadata = { kind, createdAt: timestamp };
      return writeFirestoreUpdate(
        firebase.profileDocRef(profileId),
        "SavedCreate",
        "Unable to save item.",
        {
          updatedAt: timestamp,
          [`saved.${itemId}`]: metadata,
        },
      ).pipe(Effect.as(metadata));
    }),
  );
}

function makeRemoveSaved(
  firebase: FirebaseClientShape,
  profileId: string,
  itemId: string,
): Effect.Effect<void, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  assertNonEmptyString(itemId, "itemId");
  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) =>
      writeFirestoreUpdate(
        firebase.profileDocRef(profileId),
        "SavedRemove",
        "Unable to remove saved item.",
        {
          updatedAt: timestamp,
          [`saved.${itemId}`]: Firestore.deleteField(),
        },
      ),
    ),
  );
}

function makeUpdateMatchmaker(
  firebase: FirebaseClientShape,
  profileId: string,
  criteria: Partial<MatchCriteria>,
): Effect.Effect<void, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  const dotEntries = Object.entries(encodeMatchCriteriaPartial(criteria)).map(
    ([key, value]) => [`matchmaker.${key}`, value] as const,
  );
  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) =>
      writeFirestoreUpdate(
        firebase.profileDocRef(profileId),
        "MatchmakerUpdate",
        "Unable to save matchmaker responses.",
        {
          ...Object.fromEntries(dotEntries),
          updatedAt: timestamp,
        },
      ),
    ),
  );
}

function makeUpdatePlan(
  firebase: FirebaseClientShape,
  profileId: string,
  planId: string,
  fields: Partial<Pick<Plan, "name">>,
): Effect.Effect<void, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  assertNonEmptyString(planId, "planId");
  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) =>
      writeFirestoreUpdate(
        firebase.profileDocRef(profileId),
        "PlanUpdate",
        "Unable to rename plan.",
        {
          updatedAt: timestamp,
          [`plans.${planId}.updatedAt`]: timestamp,
          [`plans.${planId}.name`]: fields.name,
        },
      ),
    ),
  );
}

function makeRemovePlan(
  firebase: FirebaseClientShape,
  profileId: string,
  planId: string,
): Effect.Effect<void, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  assertNonEmptyString(planId, "planId");
  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) =>
      writeFirestoreUpdate(
        firebase.profileDocRef(profileId),
        "PlanRemove",
        "Unable to delete plan.",
        {
          updatedAt: timestamp,
          [`plans.${planId}`]: Firestore.deleteField(),
        },
      ),
    ),
  );
}

function makeUpdateTask({
  firebase,
  profileId,
  planId,
  taskId,
  fields,
}: {
  readonly firebase: FirebaseClientShape;
  readonly profileId: string;
  readonly planId: string;
  readonly taskId: string;
  readonly fields: TaskUpdateInput;
}): Effect.Effect<void, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  assertNonEmptyString(planId, "planId");
  assertNonEmptyString(taskId, "taskId");
  const prefix = `plans.${planId}.tasks.${taskId}`;
  const categoryPatch =
    fields.category === undefined
      ? {}
      : {
          [`${prefix}.category`]: fields.category ?? Firestore.deleteField(),
        };
  const deadlinePatch =
    fields.deadline === undefined
      ? {}
      : {
          [`${prefix}.deadline`]: fields.deadline ?? Firestore.deleteField(),
        };

  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) =>
      writeFirestoreUpdate(
        firebase.profileDocRef(profileId),
        "TaskUpdate",
        "Unable to update task.",
        {
          updatedAt: timestamp,
          [`plans.${planId}.updatedAt`]: timestamp,
          [`${prefix}.updatedAt`]: timestamp,
          [`${prefix}.name`]: fields.name,
          [`${prefix}.description`]: fields.description,
          [`${prefix}.priority`]: fields.priority,
          [`${prefix}.status`]: fields.status,
          ...categoryPatch,
          ...deadlinePatch,
        },
      ),
    ),
  );
}

function makeRemoveTask(
  firebase: FirebaseClientShape,
  profileId: string,
  planId: string,
  taskId: string,
): Effect.Effect<void, ProfileError> {
  assertNonEmptyString(profileId, "profileId");
  assertNonEmptyString(planId, "planId");
  assertNonEmptyString(taskId, "taskId");
  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) =>
      writeFirestoreUpdate(
        firebase.profileDocRef(profileId),
        "TaskRemove",
        "Unable to delete task.",
        {
          updatedAt: timestamp,
          [`plans.${planId}.updatedAt`]: timestamp,
          [`plans.${planId}.tasks.${taskId}`]: Firestore.deleteField(),
        },
      ),
    ),
  );
}

function makeCreateTaskAttachment(
  firebase: FirebaseClientShape,
  target: TaskAttachmentTarget,
  input: TaskAttachmentInput,
): Effect.Effect<TaskAttachment, ProfileError> {
  assertNonEmptyString(target.profileId, "profileId");
  assertNonEmptyString(target.planId, "planId");
  assertNonEmptyString(target.taskId, "taskId");
  assertNonEmptyString(input.title, "attachment title");

  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) => {
      const attachmentId = crypto.randomUUID();
      const attachment: TaskAttachment = {
        id: attachmentId,
        title: input.title,
        body: input.body,
        tags: input.tags,
        links: input.links,
        createdAt: timestamp,
        updatedAt: timestamp,
      };
      const taskPrefix = `plans.${target.planId}.tasks.${target.taskId}`;

      return writeFirestoreUpdate(
        firebase.profileDocRef(target.profileId),
        "AttachmentCreate",
        "Unable to save attachment.",
        {
          updatedAt: timestamp,
          [`plans.${target.planId}.updatedAt`]: timestamp,
          [`${taskPrefix}.updatedAt`]: timestamp,
          [`${taskPrefix}.attachments.${attachmentId}`]: attachment,
        },
      ).pipe(Effect.as(attachment));
    }),
  );
}

function makeUpdateTaskAttachment(
  firebase: FirebaseClientShape,
  target: TaskAttachmentTarget & { readonly attachmentId: string },
  input: TaskAttachmentInput,
): Effect.Effect<void, ProfileError> {
  assertNonEmptyString(target.profileId, "profileId");
  assertNonEmptyString(target.planId, "planId");
  assertNonEmptyString(target.taskId, "taskId");
  assertNonEmptyString(target.attachmentId, "attachmentId");
  assertNonEmptyString(input.title, "attachment title");

  const taskPrefix = `plans.${target.planId}.tasks.${target.taskId}`;
  const attachmentPrefix = `${taskPrefix}.attachments.${target.attachmentId}`;

  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) =>
      writeFirestoreUpdate(
        firebase.profileDocRef(target.profileId),
        "AttachmentUpdate",
        "Unable to update attachment.",
        {
          updatedAt: timestamp,
          [`plans.${target.planId}.updatedAt`]: timestamp,
          [`${taskPrefix}.updatedAt`]: timestamp,
          [`${attachmentPrefix}.updatedAt`]: timestamp,
          [`${attachmentPrefix}.title`]: input.title,
          [`${attachmentPrefix}.body`]: input.body,
          [`${attachmentPrefix}.tags`]: input.tags,
          [`${attachmentPrefix}.links`]: input.links,
        },
      ),
    ),
  );
}

function makeRemoveTaskAttachment(
  firebase: FirebaseClientShape,
  target: TaskAttachmentTarget & { readonly attachmentId: string },
): Effect.Effect<void, ProfileError> {
  assertNonEmptyString(target.profileId, "profileId");
  assertNonEmptyString(target.planId, "planId");
  assertNonEmptyString(target.taskId, "taskId");
  assertNonEmptyString(target.attachmentId, "attachmentId");

  const taskPrefix = `plans.${target.planId}.tasks.${target.taskId}`;

  return currentIsoTimestampEffect().pipe(
    Effect.flatMap((timestamp) =>
      writeFirestoreUpdate(
        firebase.profileDocRef(target.profileId),
        "AttachmentRemove",
        "Unable to delete attachment.",
        {
          updatedAt: timestamp,
          [`plans.${target.planId}.updatedAt`]: timestamp,
          [`${taskPrefix}.updatedAt`]: timestamp,
          [`${taskPrefix}.attachments.${target.attachmentId}`]:
            Firestore.deleteField(),
        },
      ),
    ),
  );
}

function buildProfileService(
  firebase: FirebaseClientShape,
): ProfileServiceShape {
  return ProfileService.of({
    createProfile: (profileId, fields) =>
      makeCreateProfile(firebase, profileId, fields),
    updateProfile: (profileId, fields) =>
      makeUpdateProfile(firebase, profileId, fields),
    createSaved: (profileId, itemId, kind) =>
      makeCreateSaved(firebase, profileId, itemId, kind),
    removeSaved: (profileId, itemId) =>
      makeRemoveSaved(firebase, profileId, itemId),
    updateMatchmaker: (profileId, criteria) =>
      makeUpdateMatchmaker(firebase, profileId, criteria),
    createPlan: (profileId, metadata, defaultTasks) =>
      makeCreatePlan(firebase, profileId, metadata, defaultTasks),
    updatePlan: (profileId, planId, fields) =>
      makeUpdatePlan(firebase, profileId, planId, fields),
    removePlan: (profileId, planId) =>
      makeRemovePlan(firebase, profileId, planId),
    createTask: (profileId, planId, input) =>
      makeCreateTask(firebase, profileId, planId, input),
    updateTask: (profileId, planId, taskId, fields) =>
      makeUpdateTask({ firebase, profileId, planId, taskId, fields }),
    removeTask: (profileId, planId, taskId) =>
      makeRemoveTask(firebase, profileId, planId, taskId),
    createTaskAttachment: (target, input) =>
      makeCreateTaskAttachment(firebase, target, input),
    updateTaskAttachment: (target, input) =>
      makeUpdateTaskAttachment(firebase, target, input),
    removeTaskAttachment: (target) =>
      makeRemoveTaskAttachment(firebase, target),
  });
}

export function makeProfileServiceLayer(): Layer.Layer<
  ProfileService,
  never,
  FirebaseClient
> {
  return Layer.effect(
    ProfileService,
    Effect.service(FirebaseClient).pipe(Effect.map(buildProfileService)),
  );
}

export function createProfileEffect(
  profileId: string,
  fields: ProfileFormFields,
): Effect.Effect<Profile, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.createProfile(profileId, fields)),
  );
}

export function updateProfileEffect(
  profileId: string,
  fields: Partial<ProfileFormFields>,
): Effect.Effect<void, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.updateProfile(profileId, fields)),
  );
}

export function createSavedEffect(
  profileId: string,
  itemId: string,
  kind: SavedKind,
): Effect.Effect<SavedMetadata, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.createSaved(profileId, itemId, kind)),
  );
}

export function removeSavedEffect(
  profileId: string,
  itemId: string,
): Effect.Effect<void, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.removeSaved(profileId, itemId)),
  );
}

export function updateMatchmakerEffect(
  profileId: string,
  criteria: Partial<MatchCriteria>,
): Effect.Effect<void, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.updateMatchmaker(profileId, criteria)),
  );
}

export function createPlanEffect(
  profileId: string,
  metadata: Pick<Plan, "name" | "country">,
  defaultTasks?: readonly TaskDefault[],
): Effect.Effect<Plan, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) =>
      service.createPlan(profileId, metadata, defaultTasks),
    ),
  );
}

export function updatePlanEffect(
  profileId: string,
  planId: string,
  fields: Partial<Pick<Plan, "name">>,
): Effect.Effect<void, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.updatePlan(profileId, planId, fields)),
  );
}

export function removePlanEffect(
  profileId: string,
  planId: string,
): Effect.Effect<void, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.removePlan(profileId, planId)),
  );
}

export function createTaskEffect(
  profileId: string,
  planId: string,
  input: TaskCreateInput,
): Effect.Effect<Task, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.createTask(profileId, planId, input)),
  );
}

export function updateTaskEffect(
  profileId: string,
  planId: string,
  taskId: string,
  fields: TaskUpdateInput,
): Effect.Effect<void, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) =>
      service.updateTask(profileId, planId, taskId, fields),
    ),
  );
}

export function removeTaskEffect(
  profileId: string,
  planId: string,
  taskId: string,
): Effect.Effect<void, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.removeTask(profileId, planId, taskId)),
  );
}

export function createTaskAttachmentEffect(
  target: TaskAttachmentTarget,
  input: TaskAttachmentInput,
): Effect.Effect<TaskAttachment, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.createTaskAttachment(target, input)),
  );
}

export function updateTaskAttachmentEffect(
  target: TaskAttachmentTarget & { readonly attachmentId: string },
  input: TaskAttachmentInput,
): Effect.Effect<void, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.updateTaskAttachment(target, input)),
  );
}

export function removeTaskAttachmentEffect(
  target: TaskAttachmentTarget & { readonly attachmentId: string },
): Effect.Effect<void, ProfileError, ProfileService> {
  return Effect.service(ProfileService).pipe(
    Effect.flatMap((service) => service.removeTaskAttachment(target)),
  );
}
