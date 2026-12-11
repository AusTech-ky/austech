import { Container } from "@/components/ui/layout";

const d = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as React.CSSProperties;

export function PageHeader({
  title,
  lead,
  children,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-x-clip pb-16 pt-32 sm:pb-20 sm:pt-40">
      <Container>
        <h1 className="enter max-w-[52rem] text-h1 font-semibold text-ink" style={d(70)}>
          {title}
        </h1>
        {lead && (
          <p className="enter mt-6 max-w-[40rem] text-lead text-muted" style={d(140)}>
            {lead}
          </p>
        )}
        {children && (
          <div className="enter mt-9" style={d(210)}>
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}
