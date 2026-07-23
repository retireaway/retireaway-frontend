import { cva, type VariantProps } from "class-variance-authority";

const base = `flex flex-row items-center justify-beeen gap-1 rounded-full border-1 whitespace-nowrap`;

const xs = `px-2 py-1 text-xs`;

const sm = `px-4 py-2 text-sm`;

const blue = ``;
const green = ``;
const neutral = ``;
const red = ``;
const plain = ``;
const yellow = ``;
const clear = ``;
const primary = ``;
const primarybg = ``;
const accent = ``;

const dark = ``;
const light = ``;

const variants = {
  color: {
    accent,
    neutral,
    primary,
    primarybg,
    yellow,
    blue,
    green,
    plain,
    red,
    clear,
  },
  fill: { dark, light },
  size: { xs, sm },
} as const;

const compoundVariants = [
  {
    color: "clear",
    fill: "dark",
    className: `bg-black/40 text-white`,
  } as const,
  {
    color: "clear",
    fill: "light",
    className: `text-black`,
  } as const,
  {
    color: "plain",
    fill: "dark",
    className: `bg-black text-white`,
  } as const,
  {
    color: "plain",
    fill: "light",
    className: `border-neutral-100 bg-white text-neutral-500`,
  } as const,
  {
    color: "accent",
    fill: "dark",
    className: `bg-accent text-white`,
  } as const,
  {
    color: "accent",
    fill: "light",
    className: `border-accent bg-accent/5 text-accent`,
  } as const,
  {
    color: "neutral",
    fill: "dark",
    className: `bg-neutral-700 text-neutral-50`,
  } as const,
  {
    color: "neutral",
    fill: "light",
    className: `border-neutral-100 bg-neutral-50 text-neutral-500`,
  } as const,
  {
    color: "primarybg",
    fill: "light",
    className: `bg-bg border-primary text-primary`,
  } as const,
  {
    color: "primarybg",
    fill: "dark",
    className: `bg-bg border-primary text-primary`,
  } as const,
  {
    color: "yellow",
    fill: "dark",

    className: `bg-yellow-500 text-white`,
  } as const,
  {
    color: "yellow",
    fill: "light",
    className: `bg-yellow-100 text-yellow-500`,
  } as const,

  {
    color: "primary",
    fill: "dark",
    className: `bg-primary text-white`,
  } as const,
  {
    color: "primary",
    fill: "light",
    className: `border-primary bg-white text-primary`,
  } as const,
  {
    color: "blue",
    fill: "dark",
    className: `bg-blue-500 text-white`,
  } as const,

  {
    color: "blue",
    fill: "light",
    className: `border-blue-100 bg-blue-50 text-blue-500`,
  } as const,
  {
    color: "green",
    fill: "dark",
    className: `bg-green-500 text-white`,
  } as const,
  {
    color: "green",
    fill: "light",
    className: `bg-green-100 text-green-500`,
  } as const,
  {
    color: "red",
    fill: "dark",
    className: `bg-red-600 text-white`,
  } as const,
  {
    color: "red",
    fill: "light",
    className: `bg-red-50 text-red-600`,
  } as const,
];

const cn = cva(base, { variants, compoundVariants });

type RemoveNullish<T> = {
  [K in keyof T]: NonNullable<T[K]>;
};

type Variants = Required<VariantProps<typeof cn>>;

type Props = React.PropsWithChildren<RemoveNullish<Variants>>;

export function Chip({ children, size, color, fill }: Props) {
  return <div className={cn({ size, color, fill })}>{children}</div>;
}
