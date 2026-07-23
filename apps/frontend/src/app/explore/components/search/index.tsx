import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";
import { Chip } from "#/components/chip";

export function Searchbar() {
  const ref = React.useRef<HTMLInputElement | undefined>(undefined);
  const [parameters, setParameters] = Wouter.useSearchParams();
  const [search, setSearch] = React.useState(
    () => parameters.get("search") ?? "",
  );

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();

        if (search === "") {
          parameters.delete("search");
        } else {
          parameters.set("search", search);
        }

        setParameters(parameters);

        ref.current?.blur();
      }}
      onReset={(event) => {
        event.preventDefault();
        setSearch("");
        parameters.delete("search");
        setParameters(parameters);
        ref.current?.blur();
      }}
      className="flex w-full flex-row items-center gap-2 rounded-s-full rounded-e-full border border-neutral-200 bg-white px-3 py-1.5 has-focus:border-primary"
    >
      <input
        ref={undefined}
        name="search"
        id="search"
        className="w-0 grow py-2 pl-2 text-base text-neutral-600 outline-none placeholder:text-neutral-400"
        placeholder="Search..."
        autoComplete="on"
        value={search}
        onChange={(event) => {
          const { value } = event.target;
          setSearch(value);

          const clone = new URLSearchParams(parameters);
          clone.set("search", value);
          setParameters(clone);
        }}
      />
      {search !== "" && (
        <button type="reset">
          <Chip size="xs" color="red" fill="light">
            clear
            <Lucide.X className="size-3" />
          </Chip>
        </button>
      )}
      <button type="submit">
        <Lucide.Search className="stroke-primary" />
      </button>
    </form>
  );
}
