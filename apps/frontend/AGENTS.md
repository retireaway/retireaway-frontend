# RetireAway Frontend Architecture & Engineering Conventions

## Learning more about Effect

This repository uses the Effect TypeScript library (`effect@^4.1.6`).

Before writing any Effect code, first read `node_modules/effect/AGENTS.md`
**completely**, and follow the links in the file when required.

If you need to learn more about particular Effect APIs and concepts that the
guide doesn't cover, search through the source code in `node_modules/effect/src`.

### Project-Specific Effect Rules

1. **No Effect generators**: Avoid `Effect.gen`, `Effect.fn` with `function*`, `Result.gen`, and `yield*`. Compose all Effect, `Result`, `Option`, `Schema`, `Match`, and `Array` workflows strictly using pipelines (`.pipe(...)` and `pipe(...)`).
2. **Errors as values (`Result`)**: All fallible synchronous operations return `Result.Result<A, E>` (Effect v4's `Either`). All asynchronous/effectful operations use `Effect.Effect<A, E, R>` with `Schema.TaggedError` types and resolve at the UI boundary via `Effect.result` into `Result.Result<A, E>`.

## Architecture & Style Pillars

- **TigerStyle**: Safety > Performance > DX. Hard limit of 70 lines per function, paired pre/postcondition assertions (`#/utils/assert`), explicit bounds (`#/config/constants`), positive invariants, units-last naming, and zero silent error swallowing.
- **Bulletproof React**: Unidirectional imports (`shared -> features -> app`), zero cross-feature imports, centralized routes in `#/config/paths`, and no barrel `index.ts` re-export files.
- **Stateless Atomic UI Library (`src/components/ui/`)**: Strictly stateless, domain-agnostic atoms and compound molecules using React 19 conventions (`ref` prop, `React.use()`) and explicit variants instead of boolean prop proliferation.
