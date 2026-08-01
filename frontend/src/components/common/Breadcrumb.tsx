import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export interface BreadcrumbProps {
  items?: BreadcrumbItem[];
}

export const Breadcrumb: React.FC<BreadcrumbProps> = ({ items }) => {
  const location = useLocation();

  // Generate dynamic breadcrumb from location if items not provided
  const getDynamicItems = (): BreadcrumbItem[] => {
    const paths = location.pathname.split('/').filter(Boolean);
    const crumbs: BreadcrumbItem[] = [{ label: 'Dashboard', path: '/dashboard' }];

    let currentPath = '';
    paths.forEach((segment) => {
      currentPath += `/${segment}`;
      if (segment !== 'dashboard') {
        const formattedLabel = segment
          .split('-')
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
        crumbs.push({ label: formattedLabel, path: currentPath });
      }
    });

    return crumbs;
  };

  const breadcrumbs = items || getDynamicItems();

  return (
    <nav className="flex items-center gap-1.5 text-xs text-zinc-400 font-medium overflow-x-auto py-1">
      <Link
        to="/dashboard"
        className="flex items-center gap-1 hover:text-white transition-colors shrink-0 text-zinc-400"
      >
        <Home className="w-3.5 h-3.5" />
      </Link>

      {breadcrumbs.map((item, index) => {
        const isLast = index === breadcrumbs.length - 1;
        return (
          <React.Fragment key={index}>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-600 shrink-0" />
            {isLast || !item.path ? (
              <span className="text-white font-semibold truncate max-w-[150px] sm:max-w-[200px]">
                {item.label}
              </span>
            ) : (
              <Link
                to={item.path}
                className="hover:text-white transition-colors truncate max-w-[120px] sm:max-w-[180px]"
              >
                {item.label}
              </Link>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
};
