import { useCallback, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { useMediaQuery } from "@/hooks/use-media-query";
import { BackToTop } from "./back-to-top";
import { ScrollManager } from "./scroll-manager";
import { Sidebar } from "./sidebar";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const SIDEBAR_ID = "site-sidebar";
const MAIN_ID = "main-content";

export function AppLayout() {
  const isDesktop = useMediaQuery("(min-width: 1024px)");
  const location = useLocation();
  const [menu, setMenu] = useState({ open: false, locationKey: location.key });

  // Close the mobile drawer whenever navigation happens.
  const menuOpen = menu.open && menu.locationKey === location.key;
  const openMenu = () => setMenu({ open: true, locationKey: location.key });
  const closeMenu = useCallback(() => setMenu((current) => ({ ...current, open: false })), []);

  return (
    <>
      <a
        href={`#${MAIN_ID}`}
        className="sr-only z-[60] rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to main content
      </a>
      <ScrollManager mainId={MAIN_ID} />
      <div className="flex min-h-dvh">
        <Sidebar id={SIDEBAR_ID} isDesktop={isDesktop} open={isDesktop || menuOpen} onClose={closeMenu} />
        <div className="flex min-w-0 flex-1 flex-col">
          <SiteHeader menuId={SIDEBAR_ID} menuOpen={menuOpen} onOpenMenu={openMenu} />
          <main id={MAIN_ID} tabIndex={-1} className="flex-1">
            <Outlet />
          </main>
          <SiteFooter />
        </div>
      </div>
      <BackToTop />
    </>
  );
}
