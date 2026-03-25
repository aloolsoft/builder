// import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useFrappeGetDoc } from "frappe-react-sdk";

interface FooterItem {
  label: string;
  url: string;
  parent_label?: string;
}

interface GroupedFooterItems {
  [key: string]: {
    label: string;
    children: FooterItem[];
  };
}

export function MainFooter() {
  const location = useLocation();
  const { data, error } = useFrappeGetDoc("Site Settings", "Site Settings");

   // Don't render navbar on portal routes
   if (location.pathname.startsWith('/portal')) {
    return null;
  }
  // Group footer items
  const groupFooterItems = (items: FooterItem[] = []): { standalone: FooterItem[], grouped: GroupedFooterItems } => {
    const result: { standalone: FooterItem[], grouped: GroupedFooterItems } = {
      standalone: [],
      grouped: {}
    };

    items.forEach(item => {
      if (!item.parent_label) {
        // Standalone footer item
        if (item.label && item.url) {
          result.standalone.push(item);
        }
      } else {
        // Grouped item under a section
        if (!result.grouped[item.parent_label]) {
          result.grouped[item.parent_label] = {
            label: item.parent_label,
            children: []
          };
        }
        result.grouped[item.parent_label].children.push(item);
      }
    });

    return result;
  };

  const { standalone, grouped } = groupFooterItems(data?.footer_items || []);

  return (
    <footer className="bg-white dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-16">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {/* Company Info Section */}
            <div>
              <div className="flex items-center">
                {data?.footer_logo && (
                  <img src={data.footer_logo} alt={data.app_name || ""} className="h-8 w-auto" />
                )}
                <span className="ml-2 text-lg font-semibold text-gray-900 dark:text-white">
                  {data?.app_name || ""}
                </span>
              </div>
              {data?.footer_description && (
                <p className="mt-4 text-sm text-gray-600 dark:text-gray-400">
                  {data.footer_description}
                </p>
              )}
            </div>

            {/* Grouped Sections */}
            {Object.entries(grouped).map(([sectionLabel, section]) => (
              <div key={sectionLabel}>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                  {sectionLabel}
                </h3>
                <ul className="mt-4 space-y-2">
                  {section.children.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.url}
                        className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Standalone Links Section (if any) */}
            {standalone.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
                  Quick Links
                </h3>
                <ul className="mt-4 space-y-2">
                  {standalone.map((item) => (
                    <li key={item.label}>
                      <Link
                        to={item.url}
                        className="text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-gray-700 py-8">
          <p className="text-sm text-gray-600 dark:text-gray-400 text-center">
            {new Date().getFullYear()} {data?.app_name || ""}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default MainFooter;
