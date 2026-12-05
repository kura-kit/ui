import Link from "next/link";
import { buttonVariants } from "@kurakit/ui/button";
import { HomeShowcase } from "@/features/design-docs/components/home-showcase";
import { readUiPackageVersion } from "@/features/design-docs/utils/read-ui-package-version";

export default function HomePage() {
  const version = readUiPackageVersion();

  return (
    <main className="flex flex-col">
      <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-6 pt-24 pb-16 text-center">
        <a
          href="https://www.npmjs.com/package/@kurakit/ui"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full border border-border/70 px-3 py-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          v{version} is now on npm
          <span
            className="icon-[material-symbols--arrow-forward-rounded] size-3.5"
            aria-hidden="true"
          />
        </a>

        <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
          Accessible components, composed your way
        </h1>

        <p className="max-w-2xl text-base text-muted-foreground">
          Base UI primitives with a RimGlass surface layer and native CSS motion.
          Install from npm or copy the source and make it yours.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/introduction" className={buttonVariants()}>
            Get started
          </Link>
          <Link href="/components" className={buttonVariants({ variant: "secondary" })}>
            View components
          </Link>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1440px] px-4 pb-16 sm:px-6">
        <div
          style={{
            maskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 78%, transparent 100%)",
          }}
        >
          <HomeShowcase />
        </div>
      </section>

      <footer className="mx-auto w-full max-w-[1440px] px-4 py-10 sm:px-6">
        <p className="text-center text-xs text-subtle-foreground">
          KuraKit is MIT licensed. The source code is available on{" "}
          <a
            href="https://github.com/kura-kit/ui"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4 transition-colors hover:text-foreground"
          >
            GitHub
          </a>
          .
        </p>
      </footer>
    </main>
  );
}
