import { Container } from "@/components/ui/container";

export function Footer() {
  return (
    <footer className="border-t border-border">
      <Container className="py-8 flex justify-between items-center">
        <p className="text-sm text-muted-foreground">© 2026 Seja Punk</p>
        <p className="mt-2 text-sm text-muted-foreground">
          Feito e mantido pela{" "}
          <a
            href="https://vortexstudio.com.br"
            target="_blank"
            rel="noopener noreferrer"
            className=" text-primary font-extrabold hover:text-foreground transition-colors"
          >
            Vortex Studio
          </a>
        </p>
      </Container>
    </footer>
  );
}
