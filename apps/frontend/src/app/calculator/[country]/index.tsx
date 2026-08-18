import * as Lucide from "lucide-react";
import * as Wouter from "wouter";
import { Select } from "@base-ui/react/select";
import { Form } from "@base-ui/react/form";
import { Field } from "@base-ui/react/field";
import { Input } from "@base-ui/react/input";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Radio } from "@base-ui/react/radio";
import { Fieldset } from "@base-ui/react/fieldset";
import { Page } from "#/components/page";
import { ICONS } from "#/config";
import COUNTRIES from "#/data/countries.json" with { type: "json" };
import { useParametersCountry } from "#/hooks";
import { MatchmakerCard } from "#/components/matchmaker-card";
import { useSession } from "#/contexts/session";

export function Calculator() {
  const session = useSession();
  const country = useParametersCountry();
  const [, navigate] = Wouter.useLocation();

  if (session.tag === "Loading") {
    return "loading";
  }

  const formatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    notation: "compact",
    maximumFractionDigits: 2,
    compactDisplay: "short",
  });

  const defaultValues =
    session.tag === "NotAuthenticated" || session.profile === undefined
      ? {}
      : {
          age: session.profile.age,
        };

  return (
    <Page>
      <div className="mx-auto">
        <div className="mt-6 flex flex-wrap items-center gap-x-1 gap-y-0 px-6">
          <p className="">
            <span className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
              #Retirement calculator
            </span>
          </p>
          <Lucide.ChevronRight className="mt-1 size-3.5" />
          <p className="">
            <span className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
              #Country
            </span>
          </p>
          <Lucide.ChevronRight className="mt-1 size-3.5" />
          <p className="">
            <span className="border-b-0 border-neutral-800 text-xs font-medium text-neutral-800">
              #{country.name}
            </span>
          </p>
        </div>

        <div className="mt-12 grid max-w-280 grid-cols-1 gap-12 lg:grid-cols-[40fr_60fr] lg:gap-0">
          <div className="px-6 lg:sticky lg:top-32 lg:h-172 lg:border-r lg:border-neutral-200">
            <div className="rounded-md border border-neutral-300 p-3">
              <div className="relative h-60 overflow-hidden rounded-md border border-neutral-100 bg-neutral-50">
                <img
                  src={`/images/countries/${country.slug}/${country.slug}.webp`}
                  className="absolute top-0 left-0 size-full object-cover object-center"
                />
              </div>

              <div className="h-2" />

              <div className="px-1">
                <div className="flex flex-row items-center justify-start gap-2">
                  <header>
                    <h1 className="text-2xl leading-tight font-bold tracking-tight text-neutral-800 lg:text-2xl">
                      {country.name}
                    </h1>
                  </header>

                  <div className="relative size-7 overflow-hidden rounded-full border border-neutral-400">
                    <img
                      src={`https://flagcdn.com/w40/${country.code}.png`}
                      srcSet={`https://flagcdn.com/w80/${country.code}.png 2x`}
                      width="40"
                      alt={country.name}
                      className="absolute top-0 left-0 size-full object-cover object-center"
                    />
                  </div>
                </div>

                <div className="h-2" />

                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1 lg:gap-2">
                    <ChipA
                      icon={ICONS.get(country.climate)}
                      text={country.climate}
                    />

                    <Lucide.CircleSmall className="size-1.5 fill-neutral-700 stroke-neutral-400 lg:size-2" />

                    <ChipA icon={Lucide.MapPinned} text={country.subregion} />
                  </div>

                  <div className="flex items-center gap-1 lg:gap-2">
                    <ChipA
                      icon={Lucide.UserRound}
                      text={`Single ${formatter.format(country.expenditure.single)}/month`}
                    />

                    <Lucide.CircleSmall className="size-1.5 fill-neutral-700 stroke-neutral-400 lg:size-2" />

                    <ChipA
                      icon={Lucide.UsersRound}
                      text={`Couple ${formatter.format(country.expenditure.couple)}/month`}
                    />
                  </div>
                </div>

                <div className="h-6" />
              </div>
            </div>

            <div className="h-6" />

            <MatchmakerCard country={country} />
          </div>

          <div className="px-6 lg:px-12">
            <Form
              className="flex flex-col"
              onFormSubmit={(formData) => {
                const json = JSON.stringify(formData);
                const base64 = btoa(json);
                const parameter = encodeURIComponent(base64);

                navigate(`/calculator/${country.slug}/results?q=${parameter}`);
              }}
            >
              <Field.Root name="targetCountry" className="hidden flex-col">
                <Field.Label className="text-lg font-semibold tracking-tight text-neutral-800">
                  Which country would you like to retire?
                </Field.Label>
                <div className="h-4" />
                <Input
                  required
                  type="text"
                  name="targetCountry"
                  defaultValue={country.id}
                  className="rounded-md border-2 border-neutral-400 bg-neutral-50 p-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-600 data-focused:border-neutral-800 data-invalid:border-red-700"
                />
                <div className="h-2" />
                <Field.Error className="text-xs text-red-700">
                  This field is required
                </Field.Error>
              </Field.Root>

              <Field.Root name="sourceCountry" className="flex flex-col">
                <Fieldset.Root render={<RadioGroup required />}>
                  <Fieldset.Legend className="text-lg font-semibold tracking-tight text-neutral-800">
                    What country do you currently live in?
                  </Fieldset.Legend>

                  <div className="h-4" />

                  <div className="flex flex-row flex-wrap gap-2">
                    {COUNTRIES.slice(0, 50).map((homeCountry) => (
                      <Field.Item key={homeCountry.id}>
                        <Field.Label>
                          <Radio.Root
                            value={homeCountry.id}
                            className="flex flex-row items-center justify-center gap-1 rounded-s-full rounded-e-full border border-neutral-500 p-1 pr-2 outline outline-transparent data-checked:border-neutral-800 data-checked:bg-neutral-100 data-checked:outline-neutral-800"
                          >
                            <div className="relative size-7 overflow-hidden rounded-full border border-neutral-400">
                              <img
                                src={`https://flagcdn.com/w40/${homeCountry.code}.png`}
                                srcSet={`https://flagcdn.com/w80/${homeCountry.code}.png 2x`}
                                width="40"
                                alt={homeCountry.name}
                                className="absolute top-0 left-0 size-full object-cover object-center"
                              />
                            </div>
                            <span className="text-sm font-normal text-neutral-800">
                              {homeCountry.name}
                            </span>
                          </Radio.Root>
                        </Field.Label>
                      </Field.Item>
                    ))}
                  </div>

                  <div className="h-2" />
                  <Field.Error className="text-xs text-red-700">
                    This field is required
                  </Field.Error>
                </Fieldset.Root>
              </Field.Root>

              <div className="h-10" />

              <Field.Root name="currentAge" className="flex flex-col">
                <Field.Label className="text-lg font-semibold tracking-tight text-neutral-800">
                  How old are you right now?
                </Field.Label>
                <div className="h-4" />
                <Input
                  required
                  type="number"
                  name="currentAge"
                  min={18}
                  max={100}
                  className="rounded-md border-2 border-neutral-400 bg-neutral-50 p-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-600 data-focused:border-neutral-800 data-invalid:border-red-700"
                />
                <div className="h-2" />
                <Field.Error className="text-xs text-red-700">
                  This field is required
                </Field.Error>
              </Field.Root>

              <div className="h-10" />

              <Field.Root name="retirementAge" className="flex flex-col">
                <Field.Label className="text-lg font-semibold tracking-tight text-neutral-800">
                  What age would you like to retire?
                </Field.Label>
                <div className="h-4" />
                <Input
                  defaultValue={defaultValues.age}
                  required
                  type="number"
                  name="retirementAge"
                  min={18}
                  max={100}
                  className="rounded-md border-2 border-neutral-400 bg-neutral-50 p-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-600 data-focused:border-neutral-800 data-invalid:border-red-700"
                />
                <div className="h-2" />
                <Field.Error className="text-xs text-red-700">
                  This field is required
                </Field.Error>
              </Field.Root>

              <div className="h-10" />

              <Field.Root
                name="headCount"
                className="flex flex-col"
                render={
                  <Select.Root
                    items={[
                      { label: "Just me", value: "single" },
                      { label: "My partner and I", value: "couple" },
                    ]}
                    name="headCount"
                  />
                }
              >
                <div>
                  <Field.Label>
                    <Select.Label className="text-lg font-semibold tracking-tight text-neutral-800">
                      Who are you planning this retirment for?
                    </Select.Label>
                  </Field.Label>

                  <div className="h-4" />

                  <Select.Trigger className="flex w-full items-center gap-1 rounded-lg border-2 border-neutral-400 bg-neutral-50 px-4 py-3 text-sm outline-none data-invalid:border-red-700 data-popup-open:border-neutral-800">
                    <Select.Value className="inline-flex grow whitespace-nowrap text-neutral-800 placeholder:text-neutral-600">
                      {(value: Record<"label", string | undefined>) =>
                        value?.label ?? ""
                      }
                    </Select.Value>
                    <Select.Icon
                      render={
                        <Lucide.ChevronDown className="size-5 stroke-neutral-800" />
                      }
                    />
                  </Select.Trigger>

                  <Select.Portal>
                    <Select.Positioner align="start" sideOffset={8}>
                      <Select.Popup className="min-w-(--anchor-width) rounded-md border border-neutral-400 bg-white px-2 py-2 shadow-md">
                        <Select.List>
                          {[
                            { label: "Just me", value: "single" },
                            { label: "My partner and I", value: "couple" },
                          ].map((item) => (
                            <Select.Item
                              key={item.value}
                              className="rounded-sm px-4 py-3 text-sm data-highlighted:bg-neutral-200 data-highlighted:text-neutral-800"
                              value={item}
                            >
                              {item.label}
                            </Select.Item>
                          ))}
                        </Select.List>
                      </Select.Popup>
                    </Select.Positioner>
                  </Select.Portal>

                  <div className="h-2" />

                  <Field.Error className="text-xs text-red-700">
                    This field is required
                  </Field.Error>
                </div>
              </Field.Root>

              <div className="h-10" />

              <Field.Root name="expenditure" className="flex flex-col">
                <Field.Label className="text-lg font-semibold tracking-tight text-neutral-800">
                  How much do you spend a month?
                </Field.Label>
                <div className="h-4" />
                <Input
                  required
                  type="number"
                  name="expenditure"
                  min={0}
                  className="rounded-md border-2 border-neutral-400 bg-neutral-50 p-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-600 data-focused:border-neutral-800 data-invalid:border-red-700"
                />
                <div className="h-2" />
                <Field.Error className="text-xs text-red-700">
                  This field is required
                </Field.Error>
              </Field.Root>

              <div className="h-10" />

              <Field.Root name="currentSavings" className="flex flex-col">
                <Field.Label className="text-lg font-semibold tracking-tight text-neutral-800">
                  How much do you currently have saved for retirement?
                </Field.Label>
                <div className="h-4" />
                <Input
                  required
                  type="number"
                  name="currentSavings"
                  min={0}
                  className="rounded-md border-2 border-neutral-400 bg-neutral-50 p-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-600 data-focused:border-neutral-800 data-invalid:border-red-700"
                />
                <div className="h-2" />
                <Field.Error className="text-xs text-red-700">
                  This field is required
                </Field.Error>
              </Field.Root>

              <div className="h-10" />

              <Field.Root name="retirementDuration" className="flex flex-col">
                <Field.Label className="text-lg font-semibold tracking-tight text-neutral-800">
                  How many years of retirement should we plan for?
                </Field.Label>
                <div className="h-4" />
                <Input
                  required
                  type="number"
                  name="retirementDuration"
                  min={1}
                  max={50}
                  className="rounded-md border-2 border-neutral-400 bg-neutral-50 p-3 text-sm text-neutral-800 outline-none placeholder:text-neutral-600 data-focused:border-neutral-800 data-invalid:border-red-700"
                />
                <div className="h-2" />
                <Field.Error className="text-xs text-red-700">
                  This field is required
                </Field.Error>
              </Field.Root>

              <div className="h-12" />

              <button
                type="submit"
                className="w-min rounded-s-full rounded-e-full border border-neutral-700 bg-amber-300 px-6 py-4 text-base font-semibold whitespace-nowrap text-neutral-900"
              >
                Find my costs
              </button>
              <div className="h-16" />
            </Form>
          </div>
        </div>
        <div className="h-16" />
      </div>
    </Page>
  );
}

function ChipA({
  icon: Icon,
  text,
}: {
  icon?: Lucide.LucideIcon | undefined;
  text: string;
}) {
  return (
    <div className="flex flex-row items-center justify-start gap-1 lg:gap-1.5">
      {Icon && <Icon className="size-4 shrink-0 stroke-neutral-800" />}

      <div className="flex w-min items-center gap-1 border-b border-neutral-800">
        <span className="text-sm font-medium whitespace-nowrap text-neutral-800">
          {text}
        </span>
      </div>
    </div>
  );
}
