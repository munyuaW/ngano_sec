import { useCallback, useState } from "react";
import { Outlet, useLocation } from "react-router";
import { useMediaQuery } from "@/hooks/use-media-query";
import { BackToTop } from "./back-to-top";
import { MobileMenu } from "./mobile-menu";
import { ScrollManager } from "./scroll-manager";
import { SiteFooter } from "./site-footer";
import { SiteHeader } from "./site-header";

const MOBILE_MENU_ID = "mobile-menu";
const MAIN_ID = "main-content";

export function AppLayout() {
  const isDesktop = useMediaQuery("(min-width: 1280px)");
  const location = useLocation();
  const [menu, setMenu] = useState({ open: false, locationKey: location.key });

  // Close the mobile drawer on navigation, and whenever the desktop navbar takes over.
  const menuOpen = !isDesktop && menu.open && menu.locationKey === location.key;
  const openMenu = () => setMenu({ open: true, locationKey: location.key });
  const closeMenu = useCallback(
    () => setMenu((current) => ({ ...current, open: false })),
    [],
  );

  return (
    <>
      <a
        href={`#${MAIN_ID}`}
        className="sr-only z-60 rounded-lg bg-primary px-4 py-3 font-semibold text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to main content
      </a>
      <ScrollManager mainId={MAIN_ID} />
      <div className="flex min-h-dvh flex-col">
        <SiteHeader
          menuId={MOBILE_MENU_ID}
          menuOpen={menuOpen}
          onOpenMenu={openMenu}
        />
        <main id={MAIN_ID} tabIndex={-1} className="flex-1">
          <Outlet />
        </main>
        <SiteFooter />
      </div>
      <MobileMenu id={MOBILE_MENU_ID} open={menuOpen} onClose={closeMenu} />
      <BackToTop />
    </>
  );
}
