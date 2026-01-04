"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Car, Menu, X, User, PlusCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import NavSearch from "./NavSearch";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  // Handle Scroll Effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Helper for Nav Links with animations
  const NavLink = ({ href, label }: { href: string; label: string }) => {
    const isActive = pathname === href;
    return (
      <Link 
        href={href} 
        className={cn(
          "relative text-sm font-medium transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400",
          isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-600 dark:text-slate-400"
        )}
      >
        {label}
        {/* Animated Underline */}
        <span className={cn(
          "absolute -bottom-1 left-0 h-0.5 bg-blue-600 transition-all duration-300 ease-out",
          isActive ? "w-full" : "w-0 hover:w-full group-hover:w-full"
        )} />
      </Link>
    );
  };

  return (
    <nav 
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 ease-in-out border-b",
        isScrolled 
          ? "bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-slate-200 dark:border-slate-800 shadow-sm" 
          : "bg-white dark:bg-slate-950 border-transparent"
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-16 items-center justify-between">
          
          {/* LEFT: Logo */}
          <Link 
            href="/" 
            className="flex items-center gap-2 group transition-transform duration-300 hover:scale-105"
          >
            <div className="bg-blue-600 text-white p-1.5 rounded-lg shadow-lg shadow-blue-600/20 group-hover:shadow-blue-600/40 transition-all">
              <Car className="h-6 w-6" />
            </div>
            <span className="font-bold text-xl text-slate-900 dark:text-white tracking-tight">
              Auto<span className="text-blue-600">Scout</span>
            </span>
          </Link>

          {/* CENTER: Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {["/", "/browse", "/estimator", "/about"].map((path) => (
              <div key={path} className="group relative">
                <NavLink 
                  href={path} 
                  label={path === "/" ? "Home" : path.slice(1).charAt(0).toUpperCase() + path.slice(2)} 
                />
              </div>
            ))}
          </div>

          {/* RIGHT: Actions */}
          <div className="hidden md:flex items-center gap-2">
            
            {/* Search (Expandable) */}
            {!isHomePage && (
              <div className="mr-2">
                <NavSearch />
              </div>
            )}

            {/* Theme Toggle */}
            <div className="hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full p-1 transition-colors">
              <ThemeToggle />
            </div>

            <div className="h-5 w-px bg-slate-200 dark:bg-slate-800 mx-2" />

            {/* Auth Buttons */}
            <Link href="/signin">
              <Button variant="ghost" size="sm" className="text-slate-600 dark:text-slate-300 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20">
                Sign In
              </Button>
            </Link>
            
            <Link href="/sell">
              <Button 
                size="sm" 
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-md shadow-blue-600/20 transition-all hover:shadow-blue-600/40 hover:-translate-y-0.5 active:translate-y-0 gap-2"
              >
                <PlusCircle className="h-4 w-4" />
                Sell Car
              </Button>
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <div className="md:hidden flex items-center gap-4">
            {!isHomePage && <NavSearch />} {/* Show compact search on mobile too */}
            
            <button 
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md transition-colors" 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE MENU (Slide Down Animation) */}
      <div 
        className={cn(
          "md:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out border-b border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950",
          isMobileMenuOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
          {["Home", "Browse", "Estimator", "About"].map((item) => (
            <Link 
              key={item}
              href={item === "Home" ? "/" : `/${item.toLowerCase()}`} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 text-slate-600 dark:text-slate-300 font-medium transition-colors"
            >
              {item}
              {/* Active Dot for Mobile */}
              {pathname === (item === "Home" ? "/" : `/${item.toLowerCase()}`) && (
                <div className="w-2 h-2 rounded-full bg-blue-600" />
              )}
            </Link>
          ))}
          
          <div className="h-px bg-slate-100 dark:bg-slate-800 my-2" />
          
          <div className="flex items-center justify-between px-3">
            <span className="text-sm font-medium text-slate-500">Appearance</span>
            <ThemeToggle />
          </div>

          <div className="grid grid-cols-2 gap-3 mt-2">
            <Link href="/signin" onClick={() => setIsMobileMenuOpen(false)}>
              <Button variant="outline" className="w-full gap-2">
                <User className="h-4 w-4" /> Sign In
              </Button>
            </Link>
            <Link href="/sell" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white gap-2">
                <PlusCircle className="h-4 w-4" /> Sell
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}