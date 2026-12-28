import Image from "next/image";
import Link from "next/link";
import type { MegaMenu as MegaMenuData } from "./mega-menu-data";

function CategoryLabel({
  children,
  icon,
}: {
  children: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2">
      {icon}
      <p className="text-sm font-semibold text-brand-dark">{children}</p>
    </div>
  );
}

function CategoryDescription({ children }: { children: string }) {
  return (
    <p className="mt-1 text-xs leading-relaxed text-slate-500">{children}</p>
  );
}

export default function MegaMenu({ menu }: { menu: MegaMenuData }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px]">
        {/* Left: columns */}
        <div className="grid gap-0 sm:grid-cols-3">
          {menu.columns.map((column, idx) => (
            <div
              key={column.label}
              className={`p-6 ${
                idx < menu.columns.length - 1
                  ? "border-b border-slate-100 sm:border-b-0 sm:border-r"
                  : ""
              }`}
            >
              <CategoryLabel icon={column.icon}>{column.label}</CategoryLabel>
              {column.description && (
                <CategoryDescription>{column.description}</CategoryDescription>
              )}

              <ul className="mt-5 space-y-1">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="group flex items-center gap-2.5 rounded-lg px-2 py-2 transition-colors hover:bg-slate-50"
                    >
                      {link.icon && (
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center text-slate-400 group-hover:text-brand">
                          {link.icon}
                        </span>
                      )}
                      <span className="text-sm text-brand-dark group-hover:text-brand">
                        {link.title}
                      </span>
                      <span className="ml-auto text-slate-300 opacity-0 transition-opacity group-hover:opacity-100">
                        ›
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Right: featured panel */}
        <div className="relative flex flex-col overflow-hidden bg-[#0B2A3D] p-6 text-white">
          {menu.featured.image && (
            <div className="absolute inset-0">
              <Image
                src={menu.featured.image}
                alt=""
                fill
                className="object-cover opacity-90"
                sizes="280px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2A3D]/95 via-[#0B2A3D]/40 to-transparent" />
            </div>
          )}

          <div className="relative z-10 flex h-full flex-col">
            <h3 className="text-lg font-semibold leading-snug">
              {menu.featured.title}
            </h3>

            {menu.featured.bullets && menu.featured.bullets.length > 0 && (
              <ul className="mt-4 space-y-2">
                {menu.featured.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-center gap-2 text-sm">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    {bullet}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-auto pt-6">
              <Link
                href={menu.featured.href}
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur transition hover:bg-white/20"
              >
                {menu.featured.linkLabel}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Footer bar */}
      {(menu.footer || menu.cta) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50/80 px-6 py-3">
          {menu.footer ? (
            <p className="text-sm text-slate-600">
              {menu.footer.text}{" "}
              <Link
                href={menu.footer.href}
                className="font-medium text-brand hover:underline"
              >
                {menu.footer.linkLabel}
              </Link>
            </p>
          ) : (
            <span />
          )}
          {menu.cta && (
            <Link
              href={menu.cta.href}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand/90"
            >
              {menu.cta.label}
              <span aria-hidden>→</span>
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
