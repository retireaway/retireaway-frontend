export function SjpCard() {
  return (
    <div className="relative overflow-hidden">
      <div className="relative w-76 border border-neutral-200 bg-neutral-50 p-6 shadow-xl">
        <h3 className="font-serif text-4xl font-extrabold tracking-tight text-neutral-900">
          Looking for <br />
          financial <br />
          advice?
        </h3>

        <div className="h-4" />

        <p className="w-4/5 text-sm font-normal text-neutral-800">
          Working with a trusted financial adviser will help give you confidence
          that you're making informed decisions and building a financial plan
          thatΓÇÖs as individual as you are.
        </p>

        <div className="h-12" />

        <div>
          <a
            href=""
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#3fdcc8] px-6 py-3 text-sm font-semibold"
          >
            One-to-one advice
          </a>
        </div>

        <div className="h-2" />

        <img
          src="/images/st-james-place-man-phone-call.png"
          className="absolute bottom-0 left-3/5 size-64 object-contain object-center"
          alt=""
        />
      </div>

      <img
        src="/images/st-james-place-circle-lines.svg"
        className="absolute top-1/2 left-1/2 -z-10 size-56 -translate-y-1/2"
        alt=""
      />
    </div>
  );
}
