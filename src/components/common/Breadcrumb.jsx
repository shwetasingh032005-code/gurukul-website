import { Link } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";

export default function Breadcrumb({ items = [], light = true }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol
        className={`flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium ${
          light ? "text-[#E9EAF6]" : "text-[#25283D]/80"
        }`}
      >
        <li className="inline-flex items-center">
          <Link
            to="/"
            className={`inline-flex items-center gap-1.5 transition-colors ${
              light ? "hover:text-[#D6AD60]" : "hover:text-[#252B59]"
            }`}
          >
            <Home className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} className="inline-flex items-center gap-2">
              <ChevronRight
                className={`h-3.5 w-3.5 ${
                  light ? "text-[#D6AD60]/80" : "text-[#394477]"
                }`}
                aria-hidden="true"
              />
              {isLast || !item.to ? (
                <span
                  aria-current="page"
                  className={light ? "text-[#D6AD60] font-semibold" : "text-[#252B59] font-semibold"}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  className={`transition-colors ${
                    light ? "hover:text-[#D6AD60]" : "hover:text-[#252B59]"
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
