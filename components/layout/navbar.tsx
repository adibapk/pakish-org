"use client";

import { BrandLogo } from "@/components/brand/brand-logo";
import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { Button } from "../ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "../ui/navigation-menu";
import { Separator } from "../ui/separator";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { ToggleTheme } from "./toogle-theme";
import { LanguageSwitcher } from "./language-switcher";
import { localizePath, parseLocalePath } from "@/lib/i18n/config";
import { CHROME_COPY, SITE_COPY } from "@/lib/i18n/content";
import { getLocalizedNav } from "@/lib/i18n/nav";
import { cn } from "@/lib/utils";
import { ACADEMY_LOGIN_URL } from "@/lib/academy";
import {
  isNavActive,
  resolveNavHref,
} from "@/lib/navigation/site-nav";


const navTriggerClass =
  "h-9 shrink-0 bg-transparent px-3 text-sm font-medium text-foreground motion-reduce:transition-none";
const navLinkClass =
  "h-9 shrink-0 bg-transparent px-3 text-sm font-medium text-foreground motion-reduce:transition-none";

function DropdownLink({
  href,
  title,
  description,
  onNavigate,
}: {
  href: string;
  title: string;
  description: string;
  onNavigate?: () => void;
}) {
  return (
    <NavigationMenuLink asChild>
      <Link
        href={href}
        onClick={onNavigate}
        className="block rounded-md p-2.5 text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <p className="mb-0.5 font-medium leading-none text-foreground">{title}</p>
        <p className="line-clamp-2 text-xs text-muted-foreground">{description}</p>
      </Link>
    </NavigationMenuLink>
  );
}

function MobileNavLink({
  href,
  label,
  pathname,
  external,
  onNavigate,
  active,
}: {
  href: string;
  label: string;
  pathname: string;
  external?: boolean;
  onNavigate: () => void;
  active?: boolean;
}) {
  const resolved = external ? href : resolveNavHref(href, pathname);
  return (
    <Button
      onClick={onNavigate}
      asChild
      variant="ghost"
      className={cn(
        "h-11 justify-start text-base font-normal",
        active && "bg-accent text-accent-foreground"
      )}
    >
      <Link
        href={resolved}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        aria-current={active ? "page" : undefined}
      >
        {label}
        {external ? " ↗" : ""}
      </Link>
    </Button>
  );
}

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const pathname = usePathname();
  const closeMenu = React.useCallback(() => setIsOpen(false), []);
  const { locale } = parseLocalePath(pathname || "/");
  const navCopy = SITE_COPY[locale].nav;
  const nav = React.useMemo(() => getLocalizedNav(locale), [locale]);

  return (
    <header
      lang={locale === "en" ? undefined : locale === "ur" ? "ur" : "ur-Latn"}
      data-testid="site-header"
      className="sticky top-0 z-50 w-full border-b border-border bg-background/90 px-3 py-2 backdrop-blur supports-[backdrop-filter]:bg-background/75 sm:px-6"
    >
      <div className="flex min-h-14 items-center justify-between gap-2">
        <BrandLogo href="/" className="shrink-0" imageClassName="h-10 sm:h-11" />

        <NavigationMenu
          className="hidden lg:flex mx-2 min-w-0 flex-1 justify-center static"
          delayDuration={0}
        >
          <NavigationMenuList className="flex-nowrap gap-0.5">
            <NavigationMenuItem>
              <NavigationMenuTrigger className={navTriggerClass}>
                {nav.coursesLabel}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[min(100vw-2rem,36rem)] grid-cols-1 gap-0.5 p-3 sm:grid-cols-2">
                  <li className="sm:col-span-2">
                    <DropdownLink
                      href={nav.allCourses.href}
                      title={nav.allCourses.label}
                      description={nav.allCourses.description}
                    />
                  </li>
                  {nav.courses.map(({ href, label, description }) => (
                    <li key={href}>
                      <DropdownLink
                        href={href}
                        title={label}
                        description={description ?? ""}
                      />
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            <NavigationMenuItem>
              <NavigationMenuTrigger className={navTriggerClass}>
                {nav.trainingLabel}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="flex w-[min(100vw-2rem,20rem)] flex-col gap-0.5 p-3">
                  {nav.training.map(({ href, label, description }) => (
                    <li key={href}>
                      <DropdownLink
                        href={resolveNavHref(href, pathname)}
                        title={label}
                        description={description ?? ""}
                      />
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {nav.primary.map(({ href, label, external }) => {
              const resolved = external ? href : resolveNavHref(href, pathname);
              const active = isNavActive(href, pathname);
              return (
                <NavigationMenuItem key={href}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={resolved}
                      className={cn(
                        navigationMenuTriggerStyle(),
                        navLinkClass,
                        active && "bg-accent text-accent-foreground"
                      )}
                      aria-current={active ? "page" : undefined}
                      {...(external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {label}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              );
            })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <LanguageSwitcher className="hidden sm:flex" />
          <Button asChild size="sm" className={cn("h-9 px-3 text-sm font-semibold", locale === "ur" && "font-urdu")}>
            <Link href={localizePath("/admission", locale)}>{navCopy.apply}</Link>
          </Button>
          <ToggleTheme locale={locale} />
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="size-10"
                  aria-label={CHROME_COPY[locale].openMenu}
                  data-testid="mobile-menu-trigger"
                >
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="right"
                className="flex w-[min(100vw,24rem)] flex-col justify-between border-secondary bg-card"
              >
                <div className="overflow-y-auto">
                  <SheetHeader className="mb-4 text-left">
                    <SheetTitle>
                      <BrandLogo href="/" onClick={closeMenu} />
                    </SheetTitle>
                  </SheetHeader>

                  <LanguageSwitcher className="mb-4 w-fit sm:hidden" />
                  <nav className="flex flex-col gap-4 px-1" aria-label="Mobile">
                    <section>
                      <p className="mb-1 px-3 text-xs font-semibold text-muted-foreground">
                        {nav.labels.learn}
                      </p>
                      <div className="flex flex-col">
                        <MobileNavLink
                          href={nav.allCourses.href}
                          label={nav.allCourses.label}
                          pathname={pathname}
                          onNavigate={closeMenu}
                          active={pathname === nav.allCourses.href}
                        />
                        {nav.courses.map(({ href, label }) => (
                          <MobileNavLink
                            key={href}
                            href={href}
                            label={label}
                            pathname={pathname}
                            onNavigate={closeMenu}
                            active={pathname === href}
                          />
                        ))}
                        {nav.training.map(({ href, label }) => (
                          <MobileNavLink
                            key={href}
                            href={href}
                            label={label}
                            pathname={pathname}
                            onNavigate={closeMenu}
                            active={isNavActive(href, pathname)}
                          />
                        ))}
                      </div>
                    </section>

                    <Separator />

                    <section>
                      <p className="mb-1 px-3 text-xs font-semibold text-muted-foreground">
                        {nav.labels.community}
                      </p>
                      <div className="flex flex-col">
                        {nav.primary
                          .filter((link) => !link.external)
                          .map(({ href, label }) => (
                            <MobileNavLink
                              key={href}
                              href={href}
                              label={label}
                              pathname={pathname}
                              onNavigate={closeMenu}
                              active={pathname.startsWith(href)}
                            />
                          ))}
                      </div>
                    </section>

                    <Separator />

                    <section>
                      <p className="mb-1 px-3 text-xs font-semibold text-muted-foreground">
                        {nav.labels.access}
                      </p>
                      <MobileNavLink
                        href={ACADEMY_LOGIN_URL}
                        label={navCopy.academy}
                        pathname={pathname}
                        external
                        onNavigate={closeMenu}
                      />
                    </section>

                    <Separator />

                    <section>
                      <p className="mb-1 px-3 text-xs font-semibold text-muted-foreground">
                        {nav.labels.support}
                      </p>
                      <div className="flex flex-col">
                        {nav.support.map(({ href, label }) => (
                          <MobileNavLink
                            key={href}
                            href={href}
                            label={label}
                            pathname={pathname}
                            onNavigate={closeMenu}
                            active={isNavActive(href, pathname)}
                          />
                        ))}
                      </div>
                    </section>
                  </nav>
                </div>

                <SheetFooter className="flex-col items-start border-t border-secondary pt-4 sm:flex-col">
                  <ToggleTheme locale={locale} />
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
