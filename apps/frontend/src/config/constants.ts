import { assert } from "#/utils/assert";

// Explicit upper and lower bounds for domain entities and UI views.
// Asserted at module load so invalid constant edits fail before runtime use.

export const COMPARE_COUNTRY_COUNT_MAX = 2;

export const MATCHMAKER_QUESTION_COUNT = 17;

export const AGE_YEARS_MIN = 18;
export const AGE_YEARS_MAX = 120;
export const RETIREMENT_AGE_YEARS_MAX = 105;

export const RETIREMENT_DURATION_YEARS_MIN = 1;
export const RETIREMENT_DURATION_YEARS_MAX = 60;
export const RETIREMENT_DURATION_YEARS_DEFAULT = 30;

export const ANNUAL_RETURN_RATE_DEFAULT = 0.06;
export const CALCULATOR_ASSETS_COUNT_MAX = 20;
export const ASSET_GROWTH_RATE_PERCENT_MIN = -50;
export const ASSET_GROWTH_RATE_PERCENT_MAX = 100;
export const ASSET_GROWTH_RATE_PERCENT_DEFAULT = 6;

export const PLAN_NAME_LENGTH_MAX = 120;
export const TASK_NAME_LENGTH_MAX = 160;
export const TASK_DESCRIPTION_LENGTH_MAX = 2000;

export const WORKSPACE_PLANS_PREVIEW_COUNT_MAX = 3;
export const WORKSPACE_TASKS_PREVIEW_COUNT_MAX = 5;
export const WORKSPACE_MATCHES_PREVIEW_COUNT_MAX = 3;
export const WORKSPACE_SAVED_PREVIEW_COUNT_MAX = 3;

export const EXPLORE_FEATURED_DESTINATIONS_COUNT_MAX = 6;
export const EXPLORE_FEATURED_SPECIALISTS_COUNT_MAX = 3;
export const EXPLORE_RESOURCES_COLLAPSED_COUNT_MAX = 6;
export const EXPLORE_RESOURCES_EXPANDED_COUNT_MAX = 12;

export const AUTH_RESEND_COOLDOWN_SECONDS = 15;
export const SHARE_FEEDBACK_DURATION_MS = 2000;
export const SAVE_TOGGLE_DEBOUNCE_MS = 350;

export const TASK_DEADLINE_YEAR_MIN = 2000;
export const TASK_DEADLINE_YEAR_MAX = 2150;
export const TASK_DEADLINE_DUE_SOON_DAYS = 7;

export const ATTACHMENT_COUNT_PER_TASK_MAX = 25;
export const ATTACHMENT_TITLE_LENGTH_MAX = 140;
export const ATTACHMENT_BODY_LENGTH_MAX = 4000;
export const ATTACHMENT_TAGS_COUNT_MAX = 10;
export const ATTACHMENT_TAG_LENGTH_MAX = 32;
export const ATTACHMENT_LINKS_COUNT_MAX = 10;
export const ATTACHMENT_LINK_LABEL_LENGTH_MAX = 80;
export const ATTACHMENT_LINK_URL_LENGTH_MAX = 500;

export const CURRENCY_CODE_DEFAULT = "USD";
export const LOCALE_DEFAULT = "en-US";

// Startup invariant check on configuration relationships (invoked in main.tsx
// to keep this module side-effect-free for bundler tree-shaking).
export function assertConfigConstantsValid(): void {
  assert(COMPARE_COUNTRY_COUNT_MAX === 2, "compare is capped at 2 countries");
  assert(AGE_YEARS_MIN > 0, "minimum age must be positive");
  assert(AGE_YEARS_MAX > AGE_YEARS_MIN, "maximum age must exceed minimum age");
  assert(
    RETIREMENT_DURATION_YEARS_MAX >= RETIREMENT_DURATION_YEARS_DEFAULT,
    "default duration must fit within max duration",
  );
  assert(
    EXPLORE_RESOURCES_EXPANDED_COUNT_MAX > EXPLORE_RESOURCES_COLLAPSED_COUNT_MAX,
    "expanded resource limit must exceed collapsed limit",
  );
  assert(
    CALCULATOR_ASSETS_COUNT_MAX > 0,
    "calculator asset cap must be positive",
  );
  assert(
    ASSET_GROWTH_RATE_PERCENT_MAX > ASSET_GROWTH_RATE_PERCENT_MIN,
    "maximum asset growth rate must exceed minimum",
  );
  assert(
    TASK_DEADLINE_YEAR_MAX > TASK_DEADLINE_YEAR_MIN,
    "maximum deadline year must exceed minimum",
  );
  assert(
    TASK_DEADLINE_DUE_SOON_DAYS > 0,
    "due-soon threshold must be positive",
  );
  assert(
    ATTACHMENT_COUNT_PER_TASK_MAX > 0 && ATTACHMENT_TITLE_LENGTH_MAX > 0,
    "attachment limits must be positive",
  );
  assert(
    ATTACHMENT_TAGS_COUNT_MAX > 0 && ATTACHMENT_LINKS_COUNT_MAX > 0,
    "attachment tag and link caps must be positive",
  );
}
