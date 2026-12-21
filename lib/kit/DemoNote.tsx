/** The required notice shown after a demo form "succeeds". */
export function DemoNote({ className }: { className?: string }) {
  return (
    <p className={className} data-demo-note="">
      Demo — form not submitted
    </p>
  );
}
