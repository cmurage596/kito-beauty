import { Component, type ErrorInfo, type ReactNode } from "react";
import { site } from "@/config/site";
import { whatsappUrl } from "@/lib/whatsapp";

interface State {
  hasError: boolean;
}

// Keeps a rendering error from blanking the whole store.
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("Unhandled error", error, info.componentStack);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <main className="min-h-screen flex items-center justify-center bg-secondary px-4 text-center">
        <div>
          <h1 className="heading-md mb-4">Something went wrong</h1>
          <p className="text-muted-foreground mb-6">
            Please reload the page. If it keeps happening, message us on WhatsApp and we'll help you order.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="h-11 px-6 rounded-lg bg-primary text-primary-foreground font-medium"
            >
              Reload page
            </button>
            <a
              href={whatsappUrl(`Hello ${site.shortName}, the website showed an error.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-6 rounded-lg border inline-flex items-center font-medium"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </main>
    );
  }
}
