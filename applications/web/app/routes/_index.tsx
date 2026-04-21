import { Form, useActionData, useNavigation } from "react-router";
import { useState } from "react";
import { Link, Copy, Check, AlertCircle } from "lucide-react";
import type { Route } from "./+types/_index";
import {
  baseUrl,
  shortenedUrls,
  generateShortCode,
} from "@url-shortener/engine";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { Label } from "~/components/ui/label";

export function loader() {
  return {
    baseUrl: baseUrl ? baseUrl + "/s/" : "-",
  };
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const url = formData.get("url") as string;

  if (!url) {
    return { error: "URL is required" };
  }

  const shortCode = generateShortCode();

  shortenedUrls.set(shortCode, url);

  return {
    shortenedUrl: `${baseUrl}/s/${shortCode}`,
  };
}

export function meta({}: Route.MetaArgs) {
  return [
    { title: "URL Shortener" },
    { name: "description", content: "Shorten your URLs quickly and easily" },
  ];
}

export default function Index({ loaderData }: Route.ComponentProps) {
  const { baseUrl } = loaderData;
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();
  const isSubmitting = navigation.state === "submitting" || navigation.state === "loading";

  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (actionData?.shortenedUrl) {
      navigator.clipboard.writeText(actionData.shortenedUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <main className="flex-1 flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-3xl font-bold tracking-tight">URL Shortener</h1>
          <p className="text-muted-foreground">
            Simplify your links, track your clicks, and manage your URLs.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Shorten a URL</CardTitle>
            <CardDescription>
              Enter a long URL to create a short, shareable link.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form method="post" className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="url">Destination URL</Label>
                <div className="relative">
                  <Link className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="url"
                    name="url"
                    type="url"
                    placeholder="https://example.com/very-long-url"
                    required
                    className="pl-9"
                  />
                </div>
              </div>

              {actionData?.error && (
                <div className="p-3 text-sm text-destructive bg-destructive/10 border border-destructive/20 rounded-md flex items-center gap-2">
                  <AlertCircle className="h-4 w-4" />
                  {actionData.error}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting ? "Shortening..." : "Shorten URL"}
              </Button>
            </Form>
          </CardContent>
          <CardFooter className="flex-col pb-6 px-6 pt-0">
            <p className="text-xs text-muted-foreground w-full text-center">
              Your shortened URL will begin with{" "}
              <span className="font-mono text-foreground">{baseUrl}</span>
            </p>
          </CardFooter>
        </Card>

        {actionData?.shortenedUrl && (
          <Card className="border-primary/50 bg-primary/5">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Success!</CardTitle>
              <CardDescription>Your shortened URL is ready.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2">
                <Input
                  readOnly
                  value={actionData.shortenedUrl}
                  className="font-mono bg-background focus-visible:ring-0"
                />
                <Button
                  type="button"
                  variant="secondary"
                  size="icon"
                  className="shrink-0"
                  onClick={handleCopy}
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check className="h-4 w-4 text-green-600" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </main>
  );
}
