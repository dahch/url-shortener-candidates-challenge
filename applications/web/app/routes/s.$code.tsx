import { getOriginalUrl } from "@url-shortener/engine";
import { Link, isRouteErrorResponse, redirect, useRouteError } from "react-router";
import type { Route } from "./+types/s.$code";

export async function loader({ params }: Route.LoaderArgs) {
  const { code } = params;

  const url = await getOriginalUrl(code);

  if (!url) {
    throw new Response("Not Found", { status: 404 });
  }

  return redirect(url);
}


export function ErrorBoundary() {
  const error = useRouteError();

  if (isRouteErrorResponse(error) && error.status === 404) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-screen">
        <h1 className="text-4xl font-bold mb-4">404 - Link Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The short link you are trying to access does not exist or has expired.
        </p>
        <Link to="/" className="text-primary hover:underline">
          Go back to home to create a new one
        </Link>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-screen">
      <h1 className="text-4xl font-bold mb-4 text-destructive">Oops!</h1>
      <p className="text-muted-foreground">
        Something went wrong while trying to redirect you.
      </p>
    </div>
  );
}
