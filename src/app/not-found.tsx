import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export default function NotFoundPage() {
  return (
    <section className="flex min-h-screen items-center">
      <Container className="text-center">
        <p className="font-mono text-sm font-semibold uppercase tracking-widest text-accent">
          404
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Page not found
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-muted-foreground">
          The page you&rsquo;re looking for doesn&rsquo;t exist or has been moved.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button href="/">Back home</Button>
          <Button href="/#contact" variant="secondary">
            Contact me
          </Button>
        </div>
      </Container>
    </section>
  );
}
