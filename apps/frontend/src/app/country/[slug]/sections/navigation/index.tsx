export function Navigation() {
  return (
    <div className="mt-8 mb-12 hidden px-6 lg:block">
      <ul className="flex gap-8">
        <li>
          <a className="border-b-2 border-neutral-800 py-2 text-sm font-semibold tracking-tight text-neutral-800">
            Overview
          </a>
        </li>

        <li>
          <a className="border-b-2 border-white py-2 text-sm font-semibold tracking-tight text-neutral-800">
            Specialists
          </a>
        </li>

        <li>
          <a className="border-b-2 border-white py-2 text-sm font-semibold tracking-tight text-neutral-800">
            Resources
          </a>
        </li>
      </ul>
    </div>
  );
}
