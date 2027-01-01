import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function NotFoundPage() {
  return (
    <section className="py-20">
      <Container className="space-y-4">
        <p className="font-mono text-xs text-sky-400">404</p>
        <h1 className="text-2xl font-semibold text-zinc-100">Page not found</h1>
        <Link to="/" className="inline-block">
          <Button variant="secondary">Back to Home</Button>
        </Link>
      </Container>
    </section>
  );
}
