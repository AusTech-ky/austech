import { site } from "@/content/site";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/layout";
import { Reveal } from "@/components/ui/reveal";

export function CtaBand({
  title = (
    <>
      Is there a part of your business that should be simpler?
    </>
  ),
  body = "Tell us what's slowing you down. We'll give you an honest view of what software could do about it, even if the answer is “not much”.",
}: {
  title?: React.ReactNode;
  body?: string;
}) {
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <Reveal>
          {/* Sea green with a low sun, instead of another dark navy box with a glow. */}
          <div className="relative overflow-hidden rounded-[1.75rem] bg-sea px-6 py-16 text-center sm:px-12 sm:py-24">
            <div aria-hidden className="pointer-events-none absolute -bottom-28 -right-20 size-56 rounded-full bg-sun sm:-bottom-32 sm:-right-6 sm:size-72" />
            <div aria-hidden className="pointer-events-none absolute -left-10 -top-12 size-40 rounded-full bg-coral/90 sm:size-48" />
            <div className="relative mx-auto max-w-2xl">
              <h2 className="text-h2 font-semibold text-white">{title}</h2>
              <p className="mx-auto mt-5 max-w-xl text-lead text-white/80">{body}</p>
              <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
                <Button href="/contact" size="lg" arrow className="bg-white! text-sea! hover:bg-white/90!">
                  Discuss your project
                </Button>
                <Button
                  href={`mailto:${site.email}`}
                  size="lg"
                  className="bg-white/10! text-white! shadow-none! ring-1 ring-white/15 hover:bg-white/15!"
                >
                  {site.email}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
