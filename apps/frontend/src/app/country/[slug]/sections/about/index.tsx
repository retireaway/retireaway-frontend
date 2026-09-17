import * as Lucide from "lucide-react";
import type { CountryT } from "#/types/country";

export function About({ country }: { country: CountryT }) {
  return (
    <div className="px-6 lg:p-0">
      <h3 className="w-min text-lg leading-tight font-semibold tracking-tight whitespace-nowrap text-neutral-800 lg:text-xl">
        About
      </h3>

      <div className="h-4" />

      <p className="text-sm leading-relaxed text-neutral-700">
        {country.description}
      </p>

      <div className="h-4" />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[45fr_55fr]">
        <Location country={country} />

        <ul className="flex flex-col">
          {country.cities.map((city) => (
            <li key={city.name} className="border-b border-neutral-300 py-4">
              <p className="text-sm font-medium text-neutral-800">
                {city.name}
              </p>

              <div className="h-1" />

              <p className="text-xs text-neutral-700">{city.description}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="h-4 lg:h-8" />

      <h4 className="text-sm font-semibold tracking-tight text-neutral-800 lg:text-base">
        Pros
      </h4>

      <div className="h-4" />

      <ul className="flex flex-col gap-4">
        {country.pros.map((pro) => (
          <li key={pro.title}>
            <div className="flex items-start gap-2">
              <Lucide.CircleCheck className="my-0.5 size-4 shrink-0 text-green-700" />

              <div>
                <p className="text-sm font-medium text-neutral-800">
                  {pro.title}
                </p>

                <div className="h-1" />

                <p className="text-xs text-neutral-700">{pro.description}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <div className="h-4 lg:h-6" />

      <h4 className="text-sm font-semibold tracking-tight text-neutral-800 lg:text-base">
        Cons
      </h4>

      <div className="h-4" />

      <ul className="flex flex-col gap-4">
        {country.cons.map((con) => (
          <li key={con.title}>
            <div className="flex items-start gap-2">
              <Lucide.AlertCircle className="my-0.5 size-4 shrink-0 text-amber-600" />

              <div>
                <p className="text-sm font-medium text-neutral-800">
                  {con.title}
                </p>

                <div className="h-1" />

                <p className="text-xs text-neutral-700">{con.description}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Location({ country }: { country: CountryT }) {
  const apiKey = "AIzaSyBrz6B9dpe6eDvFL1u60FTogOeqOknozYU";
  const encodedName = encodeURIComponent(country.name);
  const address = `${encodedName}, ${country.region}`;
  const encodedAddress = encodeURIComponent(address);
  const mapsUrl = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${encodedAddress}`;

  return (
    <div className="overflow-hidden rounded-md border border-neutral-200 bg-neutral-50">
      <iframe
        // eslint-disable-next-line @eslint-react/dom-no-unsafe-iframe-sandbox
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        src={mapsUrl}
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
        className="h-64 w-full border-none"
      />
    </div>
  );
}
