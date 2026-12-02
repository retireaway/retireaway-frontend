import * as Wouter from "wouter";
import { SectionErrorBoundary } from "#/components/layouts/error-boundary";
import { DestinationDetailView } from "#/features/explore/components/destination-detail-view";
import { DestinationsDirectoryView } from "#/features/explore/components/destinations-directory-view";
import { ExploreHubView } from "#/features/explore/components/explore-hub-view";
import { SpecialistDetailView } from "#/features/explore/components/specialist-detail-view";
import { SpecialistsDirectoryView } from "#/features/explore/components/specialists-directory-view";

export function ExploreHubRoute() {
  return (
    <SectionErrorBoundary sectionName="Explore hub">
      <ExploreHubView />
    </SectionErrorBoundary>
  );
}

export function DestinationsDirectoryRoute() {
  return (
    <SectionErrorBoundary sectionName="Destinations directory">
      <DestinationsDirectoryView />
    </SectionErrorBoundary>
  );
}

export function DestinationDetailRoute() {
  const { country } = Wouter.useParams();
  return (
    <SectionErrorBoundary sectionName="Destination guide">
      <DestinationDetailView slug={country ?? ""} />
    </SectionErrorBoundary>
  );
}

export function SpecialistsDirectoryRoute() {
  return (
    <SectionErrorBoundary sectionName="Specialists directory">
      <SpecialistsDirectoryView />
    </SectionErrorBoundary>
  );
}

export function SpecialistDetailRoute() {
  const { specialist } = Wouter.useParams();
  return (
    <SectionErrorBoundary sectionName="Specialist profile">
      <SpecialistDetailView slug={specialist ?? ""} />
    </SectionErrorBoundary>
  );
}
