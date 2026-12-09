export function Footer({ copyright }: { copyright: string }) {
  return (
    <footer className="gutter mt-14 pb-[calc(2rem+env(safe-area-inset-bottom))] text-small text-muted lg:pb-14">
      {copyright}
    </footer>
  );
}
