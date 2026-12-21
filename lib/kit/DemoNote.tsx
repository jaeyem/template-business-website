/** The notice every demo form shows as the last line of its success message. */
export const DEMO_NOTE = "Demo, nothing was sent.";

export function DemoNote({ className }: { className?: string }) {
  return (
    <p className={className} data-demo-note="">
      {DEMO_NOTE}
    </p>
  );
}
