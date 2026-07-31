import Link from "next/link";

interface BreadcrumbProps {
  items: { label: string; href?: string }[];
}

export default function Breadcrumb({ items }: BreadcrumbProps) {
  return (
    <nav className="flex items-center gap-2 text-sm text-zinc-500 py-3">
      {items.map((item, index) => (
        <span key={index} className="flex items-center gap-2">
          {index > 0 && <span className="text-zinc-300">/</span>}
          {item.href ? (
            <Link href={item.href} className="hover:text-zinc-800 underline underline-offset-2 transition">
              {item.label}
            </Link>
          ) : (
            <span className="text-zinc-800 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}