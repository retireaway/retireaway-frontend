import * as React from "react";
import * as Wouter from "wouter";
import * as Lucide from "lucide-react";

export function Searchbar() {
  const inputRef = React.useRef<HTMLInputElement>(null);
  const [parameters, setParameters] = Wouter.useSearchParams();
  const value = parameters.get("search") ?? "";

  function updateSearch(nextValue: string) {
    const clone = new URLSearchParams(parameters);
    if (nextValue.trim() === "") {
      clone.delete("search");
    } else {
      clone.set("search", nextValue);
    }

    setParameters(clone, { replace: true });
  }

  return (
    <form
      onSubmit={(event: React.SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();
        inputRef.current?.blur();
      }}
      onReset={(event: React.SyntheticEvent<HTMLFormElement>) => {
        event.preventDefault();
        updateSearch("");
        inputRef.current?.focus();
      }}
      className="flex h-10 w-full items-center gap-2 rounded-md border border-brand-base/25 bg-brand-surface-light px-3 transition-colors focus-within:border-brand-accent focus-within:ring-1 focus-within:ring-brand-accent"
    >
      <Lucide.Search
        aria-hidden="true"
        className="size-3.5 shrink-0 text-brand-text-light"
      />
      <input
        ref={inputRef}
        type="search"
        name="search"
        aria-label="Search destinations"
        placeholder="Search destinations..."
        autoComplete="off"
        value={value}
        onChange={(event) => {
          updateSearch(event.target.value);
        }}
        className="w-0 grow bg-transparent font-roboto-mono text-xs text-brand-text outline-none placeholder:text-brand-text-lighter"
      />
      {value.length > 0 && (
        <button
          type="reset"
          aria-label="Clear search"
          className="inline-flex cursor-pointer items-center gap-1 font-roboto-mono text-[10px] text-brand-accent underline underline-offset-2 hover:opacity-80"
        >
          Clear
        </button>
      )}
    </form>
  );
}
