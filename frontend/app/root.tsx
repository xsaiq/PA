import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import React, { Suspense } from "react";
import type { LinksFunction, MetaFunction } from "react-router";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "sonner";
import { NuqsAdapter } from "nuqs/adapters/react";

import { queryClient } from "~/modules/shared/utils/query-client";
import "~/styles/globals.css";

export const meta: MetaFunction = () => [
  { title: "CSIRT Frontend" },
  { name: "description", content: "CSIRT Incident Management System" },
];

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
  },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <Suspense
          fallback={
            <div className="flex items-center justify-center h-screen w-screen">
              <span className="text-muted-foreground text-lg">Loading...</span>
            </div>
          }
        >
          <Outlet />
        </Suspense>
      </NuqsAdapter>
      <Toaster />
      <ReactQueryDevtools
        initialIsOpen={false}
        buttonPosition={"bottom-left"}
      />
    </QueryClientProvider>
  );
}
