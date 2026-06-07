import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet, Link, createRootRouteWithContext, useRouter, useRouterState,
  HeadContent, Scripts,
} from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFab } from "@/components/site/WhatsAppFab";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 pt-24">
      <div className="max-w-md text-center">
        <h1 className="serif text-8xl font-bold text-primary">404</h1>
        <h2 className="mt-4 serif text-2xl">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">The page you're looking for has moved or never existed.</p>
        <Link to="/" className="mt-8 inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-3 text-xs uppercase tracking-[0.25em] hover:bg-emerald transition">
          Return Home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 pt-24">
      <div className="max-w-md text-center">
        <h1 className="serif text-2xl">Something didn't load</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="bg-primary text-primary-foreground px-6 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-emerald">Try again</button>
          <a href="/" className="border border-border px-6 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-muted">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "HAWERA — Step Into Street Luxury" },
      { name: "description", content: "Ultra-luxury sneakers, watches, sunglasses and belts. Crafted for those who move different." },
      { property: "og:title", content: "HAWERA — Step Into Street Luxury" },
      { property: "og:description", content: "Ultra-luxury sneakers, watches, sunglasses and belts. Crafted for those who move different." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "HAWERA — Step Into Street Luxury" },
      { name: "twitter:description", content: "Ultra-luxury sneakers, watches, sunglasses and belts. Crafted for those who move different." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/bb1e483f-c029-4438-a615-b7b3a909b9ff" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/attachments/og-images/bb1e483f-c029-4438-a615-b7b3a909b9ff" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "stylesheet", href: appCss }],
    scripts: [
      {
        children: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1298956232400168');fbq('track','PageView');`,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isHome = path === "/";
  const isAdmin = path.startsWith("/webowner");

  return (
    <QueryClientProvider client={queryClient}>
      {!isAdmin && <Navbar transparent={isHome} />}
      <main className={!isAdmin ? "min-h-screen" : ""}>
        <Outlet />
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <WhatsAppFab />}
      <Toaster richColors position="top-center" />
    </QueryClientProvider>
  );
}
