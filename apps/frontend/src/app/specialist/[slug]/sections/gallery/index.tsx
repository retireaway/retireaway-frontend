import type { SpecialistT } from "#/types/specialist";

export function Gallery({ specialist }: { specialist: SpecialistT }) {
  return (
    <div className="relative h-56 overflow-hidden border border-neutral-300 bg-neutral-50 lg:h-96 lg:rounded-md">
      <img
        src={specialist.coverImage}
        className="absolute top-0 left-0 size-full object-cover object-center"
        alt={`${specialist.name} cover`}
      />
    </div>
  );
}
