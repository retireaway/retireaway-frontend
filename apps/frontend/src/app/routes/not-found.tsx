import * as Wouter from "wouter";
import { AppFrame } from "#/components/layouts/app-frame";
import { buttonVariants } from "#/components/ui/button";
import { EmptyState } from "#/components/ui/empty-state";
import { paths } from "#/config/paths";

export function LegacyCountryRedirect() {
  const { country } = Wouter.useParams();
  const target =
    country === undefined || country.length === 0
      ? paths.explore.destinations.getHref()
      : paths.explore.destination.getHref(country);
  return <Wouter.Redirect to={target} replace />;
}

export function LegacySpecialistRedirect() {
  const { slug } = Wouter.useParams();
  const target =
    slug === undefined || slug.length === 0
      ? paths.explore.specialists.getHref()
      : paths.explore.specialist.getHref(slug);
  return <Wouter.Redirect to={target} replace />;
}

export function NotFoundRoute() {
  return (
    <AppFrame crumbs={[{ label: "Not found" }]}>
      <EmptyState.Root>
        <EmptyState.Title>Page not found</EmptyState.Title>
        <EmptyState.Description>
          The page you requested does not exist or may have moved.
        </EmptyState.Description>
        <EmptyState.Actions>
          <Wouter.Link
            href={paths.explore.hub.getHref()}
            className={buttonVariants({
              variant: "primary",
              size: "md",
              className: "px-5",
            })}
          >
            Explore destinations
          </Wouter.Link>
          <Wouter.Link
            href={paths.workspace.getHref()}
            className={buttonVariants({
              variant: "secondary",
              size: "md",
              className: "px-5",
            })}
          >
            Open workspace
          </Wouter.Link>
        </EmptyState.Actions>
      </EmptyState.Root>
    </AppFrame>
  );
}
