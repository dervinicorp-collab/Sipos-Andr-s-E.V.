import { useState } from "react";
import { Link, useLocation } from "react-router";
import { Zap, Menu, Moon, Sun, Phone, ChevronDown } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "./ui/button";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  const services = [
    { href: "/residential", label: "Lakossági" },
    { href: "/commercial", label: "Kereskedelmi" },
    { href: "/specialty", label: "Speciális" },
  ];

  const mainLinks = [
    { href: "/about", label: "Rólunk" },
    { href: "/referencia", label: "Referencia" },
    { href: "/contact", label: "Kapcsolat" },
  ];

  const isActive = (href: string) => {
    if (href === "/") {
      return location.pathname === "/";
    }
    return location.pathname.startsWith(href);
  };

  const isServiceActive = () => {
    return services.some(service => location.pathname.startsWith(service.href));
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <Zap className="h-8 w-8 text-[var(--vie-gold)] group-hover:scale-110 transition-transform" fill="currentColor" />
            <div className="absolute inset-0 bg-[var(--vie-dusty-teal)] blur-md opacity-30 group-hover:opacity-50 transition-opacity" />
          </div>
          <div className="flex flex-col">
            <span className="font-bold text-lg leading-tight">Sipos András E.V.</span>
            <span className="text-xs text-muted-foreground hidden sm:block">Villanyszerelés & Kivitelezés</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          <Link
            to="/"
            className={`text-sm transition-colors hover:text-[var(--vie-gold)] relative ${isActive("/") ? "text-[var(--vie-gold)]" : "text-foreground"
              }`}
          >
            Kezdőlap
            {isActive("/") && (
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--vie-gold)]" />
            )}
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger className={`flex items-center gap-1 text-sm transition-colors hover:text-[var(--vie-gold)] ${isServiceActive() ? "text-[var(--vie-gold)]" : "text-foreground"
              } outline-none`}>
              Szolgáltatások
              <ChevronDown className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="center">
              {services.map((service) => (
                <DropdownMenuItem key={service.href} asChild>
                  <Link to={service.href} className="w-full cursor-pointer">
                    {service.label}
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          {mainLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-sm transition-colors hover:text-[var(--vie-gold)] relative ${isActive(link.href) ? "text-[var(--vie-gold)]" : "text-foreground"
                }`}
            >
              {link.label}
              {isActive(link.href) && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[var(--vie-gold)]" />
              )}
            </Link>
          ))}

          <Link
            to="/emergency"
            className={`text-sm font-medium transition-colors hover:text-destructive relative ${isActive("/emergency") ? "text-destructive" : "text-foreground"
              }`}
          >
            Sürgősségi
            {isActive("/emergency") && (
              <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-destructive" />
            )}
          </Link>
        </nav>

        {/* Right Side Actions */}
        <div className="flex items-center gap-2">
          {/* Emergency Hotline */}
          <a
            href="tel:+36-30-123-4567"
            className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors"
          >
            <Phone className="h-4 w-4" />
            <span className="text-sm font-medium">0-24 Sürgősségi hívás</span>
          </a>

          {/* Dark Mode Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label="Téma váltása"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          </Button>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon" aria-label="Menü megnyitása">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] overflow-y-auto">
              <div className="flex flex-col gap-4 mt-8">
                <Link to="/" className="flex items-center gap-2 mb-4" onClick={() => setIsOpen(false)}>
                  <Zap className="h-6 w-6 text-[var(--vie-gold)]" fill="currentColor" />
                  <span className="font-bold">Sipos András E.V.</span>
                </Link>

                <Link
                  to="/"
                  onClick={() => setIsOpen(false)}
                  className={`text-lg py-2 px-4 rounded-lg transition-colors ${isActive("/")
                    ? "bg-[var(--vie-gold)]/10 text-[var(--vie-gold)]"
                    : "hover:bg-muted"
                    }`}
                >
                  Kezdőlap
                </Link>

                <div className="px-4 py-2">
                  <div className="text-sm font-medium text-muted-foreground mb-2">Szolgáltatások</div>
                  <div className="flex flex-col gap-1 pl-4 border-l-2 border-muted">
                    {services.map((service) => (
                      <Link
                        key={service.href}
                        to={service.href}
                        onClick={() => setIsOpen(false)}
                        className={`py-2 px-2 rounded-lg transition-colors ${isActive(service.href)
                          ? "text-[var(--vie-gold)]"
                          : "hover:text-[var(--vie-gold)]"
                          }`}
                      >
                        {service.label}
                      </Link>
                    ))}
                  </div>
                </div>

                {mainLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg py-2 px-4 rounded-lg transition-colors ${isActive(link.href)
                      ? "bg-[var(--vie-gold)]/10 text-[var(--vie-gold)]"
                      : "hover:bg-muted"
                      }`}
                  >
                    {link.label}
                  </Link>
                ))}

                <Link
                  to="/emergency"
                  onClick={() => setIsOpen(false)}
                  className={`text-lg py-2 px-4 rounded-lg transition-colors ${isActive("/emergency")
                    ? "bg-destructive/10 text-destructive"
                    : "hover:bg-muted text-destructive"
                    }`}
                >
                  Sürgősségi
                </Link>

                <a
                  href="tel:+36-30-123-4567"
                  className="flex items-center gap-2 px-4 py-3 rounded-lg bg-destructive text-destructive-foreground mt-4"
                >
                  <Phone className="h-5 w-5" />
                  <span className="font-medium">0-24 Sürgősségi hívás</span>
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
