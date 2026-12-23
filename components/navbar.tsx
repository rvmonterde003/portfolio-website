"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, Moon, Sun, X } from "lucide-react"
import { useTheme } from "next-themes"
import { openBooking } from "@/lib/booking"
import { focusRing, label } from "@/lib/site"

const links = [
  { name: "How it works", href: "/#how" },
  { name: "Work", href: "/work" },
  { name: "Guides", href: "/guides" },
  { name: "2-minute check", href: "/check" },
]
const iconButton = `flex h-11 w-11 cursor-pointer items-center justify-center rounded-sm border border-line/20 transition-colors hover:bg-ink hover:text-surface ${focusRing}`

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()
  const pathname = usePathname()

  useEffect(() => setMounted(true), [])
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", close)
    return () => window.removeEventListener("keydown", close)
  }, [open])

  const isDark = mounted ? resolvedTheme === "dark" : true

  return (
    <header className="fixed top-0 z-50 w-full border-b border-line/10 bg-surface/85 text-ink backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-6">
        <Link href="/" className={`flex items-center gap-2 ${focusRing}`} aria-label="Monterde Systems, home">
          <Image src="/images/logo.png" alt="" width={32} height={32} className="dark:invert" priority />
          <span className={`${label} hidden text-sm min-[420px]:inline`}>monterde</span>
        </Link>
        <div className="flex items-center gap-2 lg:gap-8">
          <div className={`hidden items-center gap-8 lg:flex ${label}`}>
            {links.map((link) => <Link key={link.href} href={link.href} className={`py-3 transition-opacity hover:opacity-60 ${focusRing}`}>{link.name}</Link>)}
          </div>
          <button type="button" onClick={() => openBooking("nav")} className={`min-h-11 cursor-pointer rounded-sm bg-ink px-4 text-surface transition-opacity hover:opacity-90 ${label} ${focusRing}`}>Book a call</button>
          <button type="button" onClick={() => setTheme(isDark ? "light" : "dark")} aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"} className={iconButton}>
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <button type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" className={`${iconButton} lg:hidden`}>
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className={`flex flex-col border-t border-line/10 bg-surface px-6 pb-6 lg:hidden ${label} text-sm`}>
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={`border-b border-line/10 py-5 ${focusRing}`}>{link.name}</Link>)}
        </div>
      )}
    </header>
  )
}
