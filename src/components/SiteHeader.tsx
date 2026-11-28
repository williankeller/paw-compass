"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const NAV_LINKS = [
  { href: "/foods", icon: "bi-egg-fried", color: "danger", label: "Foods" },
  { href: "/plants", icon: "bi-flower1", color: "success", label: "Plants" },
] as const;

const TOOL_LINKS = [
  {
    href: "/tools/chocolate-toxicity-calculator",
    icon: "bi-exclamation-octagon",
    color: "danger",
    label: "Chocolate toxicity",
  },
  {
    href: "/tools/pet-age-calculator",
    icon: "bi-calendar-heart",
    color: "purple",
    label: "Age calculator",
  },
  {
    href: "/tools/food-portion-calculator",
    icon: "bi-cup-hot",
    color: "orange",
    label: "Food portions",
  },
  {
    href: "/tools/vaccine-timeline",
    icon: "bi-shield-plus",
    color: "primary",
    label: "Vaccine timeline",
  },
  {
    href: "/guides/new-puppy-checklist",
    icon: "bi-check2-square",
    color: "purple",
    label: "New puppy checklist",
  },
  {
    href: "/guides/new-kitten-checklist",
    icon: "bi-check2-circle",
    color: "pink",
    label: "New kitten checklist",
  },
] as const;

const GEAR_LINKS = [
  {
    href: "/gear/puppy-essentials",
    icon: "bi-check2-square",
    color: "purple",
    label: "Puppy essentials",
  },
  {
    href: "/gear/kitten-essentials",
    icon: "bi-check2-circle",
    color: "pink",
    label: "Kitten essentials",
  },
  { href: "/gear/feeding", icon: "bi-cup-hot", color: "orange", label: "Feeding & bowls" },
  { href: "/gear/home-safety", icon: "bi-shield-plus", color: "primary", label: "Home safety" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();

  // Close the mobile offcanvas after a client-side navigation. We do this here
  // (rather than data-bs-dismiss on the links) because dismiss calls
  // preventDefault on anchors, which would cancel the navigation itself.
  useEffect(() => {
    let cancelled = false;
    import("bootstrap/dist/js/bootstrap.bundle.min.js").then((mod) => {
      if (cancelled) return;
      const bs = mod as unknown as {
        Offcanvas?: { getInstance: (el: Element) => { hide: () => void } | null };
        default?: { Offcanvas?: { getInstance: (el: Element) => { hide: () => void } | null } };
      };
      const Offcanvas =
        bs.Offcanvas ??
        bs.default?.Offcanvas ??
        (window as unknown as { bootstrap?: { Offcanvas?: typeof bs.Offcanvas } }).bootstrap
          ?.Offcanvas;
      const el = document.getElementById("offcanvasNavbarToggle");
      if (Offcanvas && el) Offcanvas.getInstance(el)?.hide();
    });
    return () => {
      cancelled = true;
    };
  }, [pathname]);

  return (
    <div className="header__container container py-3">
      <div className="d-flex align-items-center gap-3">
        <div className="header__logo d-flex align-items-center flex-shrink-0">
          <Link href="/">
            <img
              decoding="async"
              loading="eager"
              src="/images/logo/pawcompass-logo.png"
              alt="PawCompass Logo"
              className="img-fluid"
              width={50}
              height={50}
            />
          </Link>
          <span className="h4 fw-bold ms-2 mb-0">
            <Link className="text-body text-decoration-none" href="/">
              PawCompass
            </Link>
          </span>
        </div>

        {/* Desktop navigation */}
        <nav className="d-none d-lg-flex align-items-center gap-4 ms-auto flex-shrink-0">
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="nav-link fw-semibold text-body p-0">
              <i className={`bi ${l.icon} text-${l.color} me-1`} aria-hidden="true"></i>
              {l.label}
            </Link>
          ))}
          <div className="dropdown">
            <button
              className="btn nav-link dropdown-toggle fw-semibold text-body p-0"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="bi bi-tools me-1"></i>Tools
            </button>
            <ul className="dropdown-menu dropdown-menu-end dropdown-menu--discover">
              {TOOL_LINKS.map((l) => (
                <li key={l.href}>
                  <Link className="dropdown-item d-flex align-items-center" href={l.href}>
                    <i className={`bi ${l.icon} text-${l.color} me-2 discover-menu__icon`}></i>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <Link className="dropdown-item d-flex align-items-center" href="/guides">
                  <i className="bi bi-grid text-purple me-2 discover-menu__icon"></i>
                  All guides & tools
                </Link>
              </li>
            </ul>
          </div>
          <div className="dropdown">
            <button
              className="btn nav-link dropdown-toggle fw-semibold text-body p-0"
              type="button"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              <i className="bi bi-bag-heart me-1"></i>Gear
            </button>
            <ul className="dropdown-menu dropdown-menu-end dropdown-menu--discover">
              {GEAR_LINKS.map((l) => (
                <li key={l.href}>
                  <Link className="dropdown-item d-flex align-items-center" href={l.href}>
                    <i className={`bi ${l.icon} text-${l.color} me-2 discover-menu__icon`}></i>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <hr className="dropdown-divider" />
              </li>
              <li>
                <Link className="dropdown-item d-flex align-items-center" href="/gear">
                  <i className="bi bi-bag-heart text-success me-2 discover-menu__icon"></i>
                  All gear picks
                </Link>
              </li>
            </ul>
          </div>
          <Link href="/my-pets" className="btn btn-purple hover-pink d-flex align-items-center">
            <i className="pxli pxli-paw text-white"></i>
            <strong className="ms-1 text-white">My pets</strong>
          </Link>
        </nav>

        {/* Mobile: hamburger */}
        <div className="d-flex d-lg-none align-items-center gap-2 ms-auto">
          <button
            className="navbar-toggler border-0"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasNavbarToggle"
            aria-controls="offcanvasNavbarToggle"
            aria-label="Toggle navigation"
          >
            <i className="bi bi-list fs-1"></i>
          </button>
        </div>
      </div>

      {/* Mobile offcanvas menu */}
      <div
        className="offcanvas offcanvas-end"
        tabIndex={-1}
        id="offcanvasNavbarToggle"
        aria-labelledby="offcanvasNavbarToggleLabel"
      >
        <div className="offcanvas-header">
          <h5 className="offcanvas-title mb-0">PawCompass</h5>
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <ul className="navbar-nav flex-grow-1 offcanvas-nav">
            {[...NAV_LINKS, ...TOOL_LINKS, ...GEAR_LINKS].map((l) => (
              <li className="nav-item" key={l.href}>
                <Link className="offcanvas-nav__link d-flex align-items-center" href={l.href}>
                  <i className={`bi ${l.icon} text-${l.color} me-3 discover-menu__icon`}></i>
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="nav-item">
              <Link className="offcanvas-nav__link d-flex align-items-center" href="/guides">
                <i className="bi bi-grid text-purple me-3 discover-menu__icon"></i>
                All guides & tools
              </Link>
            </li>
            <li className="nav-item">
              <Link className="offcanvas-nav__link d-flex align-items-center" href="/gear">
                <i className="bi bi-bag-heart text-success me-3 discover-menu__icon"></i>
                All gear picks
              </Link>
            </li>
            <li className="nav-item">
              <hr className="my-2" />
            </li>
            <li className="nav-item">
              <Link
                href="/my-pets"
                className="btn btn-purple hover-pink btn-lg w-100 justify-content-center d-flex align-items-center"
              >
                <i className="pxli pxli-paw text-white"></i>
                <strong className="ms-1 text-white">My pets</strong>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
