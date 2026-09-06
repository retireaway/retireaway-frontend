export function Aside() {
  return (
    <aside className="relative overflow-hidden">
      <div className="absolute size-full bg-black" />

      <img
        className="absolute size-full object-cover object-[center_25%] opacity-80"
        src="/images/couple.jpg"
      />

      <div className="absolute flex size-full items-center justify-center">
        {/* Content */}
      </div>
    </aside>
  );
}
