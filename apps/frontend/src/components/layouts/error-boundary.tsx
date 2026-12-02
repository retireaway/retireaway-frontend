import * as Lucide from "lucide-react";
import * as React from "react";
import { Button } from "#/components/ui/button";
import { Callout } from "#/components/ui/callout";

type SectionErrorBoundaryProps = {
  readonly sectionName: string;
  readonly children: React.ReactNode;
};

type SectionErrorBoundaryState = {
  readonly errorMessage: string | undefined;
};

export class SectionErrorBoundary extends React.Component<
  SectionErrorBoundaryProps,
  SectionErrorBoundaryState
> {
  static getDerivedStateFromError(error: unknown): SectionErrorBoundaryState {
    const message =
      error instanceof Error
        ? error.message
        : "An unexpected rendering error occurred.";
    return { errorMessage: message };
  }

  override state: SectionErrorBoundaryState = {
    errorMessage: undefined,
  };

  handleReset = (): void => {
    this.setState({ errorMessage: undefined });
  };

  override render(): React.ReactNode {
    if (this.state.errorMessage !== undefined) {
      return (
        <div className="my-6">
          <Callout
            variant="error"
            title={`Unable to render ${this.props.sectionName}`}
            icon={<Lucide.AlertTriangle className="size-4" />}
          >
            <p>{this.state.errorMessage}</p>
            <div className="mt-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={this.handleReset}
              >
                <Lucide.RotateCcw className="size-3.5" />
                Try again
              </Button>
            </div>
          </Callout>
        </div>
      );
    }

    return this.props.children;
  }
}
