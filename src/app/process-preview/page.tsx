import { getProcess } from "@/lib/content";
import { Process } from "@/components/sections/process";

// Temporary page to compare backgrounds for the process section. Not for merge.

function Label({ children }: { children: React.ReactNode }) {
  return <div className="my-8 bg-ink px-4 py-3 text-center text-sm font-semibold text-white">{children}</div>;
}

export default async function Preview() {
  const steps = await getProcess();
  const opts = [
    ["1", "dark", "Dark navy with a blue and teal glow (like the product panels)"],
    ["2", "sea", "Deep blue to sea teal, with a warm sun glow in the corner"],
    ["3", "sky", "Soft sky blue to soft teal, white step cards"],
    ["4", "sand", "Warm sand to soft coral, white step cards"],
  ] as const;
  return (
    <div className="pb-32 pt-16">
      <Label>Current: no background</Label>
      <Process steps={steps} />
      {opts.map(([id, look, label]) => (
        <div key={id} id={`opt-${id}`}>
          <Label>
            Option {id}: {label}
          </Label>
          <Process steps={steps} look={look} />
        </div>
      ))}
    </div>
  );
}
