interface FooterProps {
  name: string;
  credit: string;
}

export function Footer({ name, credit }: FooterProps) {
  const year = new Date().getFullYear();
  return (
    <footer className="flex flex-col gap-1 px-3 pb-10 pt-6 text-xs text-muted sm:flex-row sm:justify-between sm:px-5 lg:pl-9 lg:pr-40 xl:px-40">
      <p>
        © {year} {name}
      </p>
      <p>{credit}</p>
    </footer>
  );
}
