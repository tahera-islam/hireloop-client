"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"

import { Button, buttonVariants } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Company", href: "/companies" },
  { label: "Pricing", href: "/pricing" },
]

const signInClasses =
  "h-[38px] rounded-[8px] border border-black/10 bg-white px-4 py-1.5 text-[16px] font-semibold text-[#645bff] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_1px_2px_rgba(0,0,0,0.25)] hover:bg-white/90 hover:text-[#645bff] dark:border-black/10 dark:bg-white dark:hover:bg-white/90"

const getStartedClasses =
  "h-[52px] rounded-[8px] border border-black/10 bg-primary px-4 py-1.5 text-[16px] font-medium text-[#ededef] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_1px_2px_rgba(0,0,0,0.25)] hover:bg-primary/90"

export function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header className="px-4 pt-4 sm:px-6 lg:px-10 lg:pt-6">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-17 w-full max-w-330 items-center justify-between gap-4 rounded-[14px] border border-border bg-card shadow-[0_2px_10px_rgba(0,0,0,0.25)]"
      >
        <Link
          href="/"
          aria-label="HireLoop home"
          className="flex h-full shrink-0 items-center pl-4 lg:pl-0"
        >
          <Image
            src="/logo.png"
            alt="HireLoop"
            width={154}
            height={44}
            priority
            className="h-11 w-auto"
          />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden h-full items-center rounded-[8px] border border-border bg-secondary px-6 py-2 lg:flex">
          <ul className="flex items-center gap-5">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "text-[16px] leading-[1.8] tracking-[-0.2px] whitespace-nowrap text-foreground transition-opacity hover:opacity-100",
                    isActive(item.href)
                      ? "font-bold"
                      : "font-normal opacity-90"
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <span
            aria-hidden="true"
            className="mx-6 h-6 w-px shrink-0 bg-[#a8a8a8]/40"
          />

          <div className="flex items-center gap-4">
            <Link
              href="/sign-in"
              className={cn(buttonVariants({ variant: "outline" }), signInClasses)}
            >
              Sign In
            </Link>
            <Link
              href="/sign-up"
              className={cn(buttonVariants(), getStartedClasses)}
            >
              Get Started
            </Link>
          </div>
        </div>

        {/* Mobile menu trigger */}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Open navigation menu"
          onClick={() => setOpen(true)}
          className="mr-2 size-10 rounded-[8px] text-foreground hover:bg-accent hover:text-foreground lg:hidden"
        >
          <Menu className="size-5" />
        </Button>
      </nav>

      {/* Mobile navigation sheet */}
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent
          side="right"
          className="w-[88%] gap-0 border-l border-border bg-background p-0 text-foreground sm:max-w-[360px]"
        >
          <SheetHeader className="flex-row items-center border-b border-border p-5 pr-14">
            <SheetTitle className="flex items-center">
              <Image
                src="/logo.png"
                alt="HireLoop"
                width={154}
                height={44}
                className="h-11 w-auto"
              />
              <span className="sr-only">Navigation menu</span>
            </SheetTitle>
            <SheetDescription className="sr-only">
              Browse HireLoop pages and account actions.
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-1 flex-col gap-6 overflow-y-auto p-5">
            <nav aria-label="Mobile navigation">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={cn(
                        "flex items-center rounded-[10px] px-3 py-3 text-[16px] tracking-[-0.2px] transition-colors",
                        isActive(item.href)
                          ? "bg-secondary font-bold text-foreground"
                          : "text-foreground/80 hover:bg-secondary hover:text-foreground"
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div aria-hidden="true" className="h-px w-full bg-border" />

            <div className="flex flex-col gap-3">
              <Link
                href="/sign-in"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  signInClasses,
                  "h-11 w-full"
                )}
              >
                Sign In
              </Link>
              <Link
                href="/sign-up"
                onClick={() => setOpen(false)}
                className={cn(
                  buttonVariants(),
                  getStartedClasses,
                  "h-12 w-full"
                )}
              >
                Get Started
              </Link>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
