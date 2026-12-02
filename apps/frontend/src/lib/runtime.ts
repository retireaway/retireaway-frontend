import * as Effect from "effect/Effect";
import * as Layer from "effect/Layer";
import * as ManagedRuntime from "effect/ManagedRuntime";
import type * as Result from "effect/Result";
import {
  type AuthService,
  makeAuthServiceLayer,
} from "#/lib/api/auth-service";
import {
  makeProfileServiceLayer,
  type ProfileService,
} from "#/lib/api/profile-service";
import {
  type FirebaseClient,
  makeFirebaseClientLayer,
} from "#/lib/firebase-client";

export type AppServices = FirebaseClient | AuthService | ProfileService;

let cachedRuntime: ManagedRuntime.ManagedRuntime<AppServices, never> | undefined;

function buildAppRuntime(): ManagedRuntime.ManagedRuntime<AppServices, never> {
  const firebaseLayer = makeFirebaseClientLayer();
  const dependentServicesLayer = Layer.mergeAll(
    makeAuthServiceLayer(),
    makeProfileServiceLayer(),
  ).pipe(Layer.provide(firebaseLayer));

  return ManagedRuntime.make(Layer.merge(firebaseLayer, dependentServicesLayer));
}

export function getAppRuntime(): ManagedRuntime.ManagedRuntime<
  AppServices,
  never
> {
  cachedRuntime ??= buildAppRuntime();
  return cachedRuntime;
}

// Executes any Effect requiring AppServices and resolves its outcome as an
// explicit Result<A, E> value so UI callers handle errors without try/catch.
export async function runAppEffect<A, E>(
  program: Effect.Effect<A, E, AppServices>,
): Promise<Result.Result<A, E>> {
  return getAppRuntime().runPromise(program.pipe(Effect.result));
}
