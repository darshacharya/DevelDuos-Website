import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, X, MessageSquare } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" }
  ];

  const isActive = (href: string) => {
    if (href === "/" && location.pathname === "/") return true;
    if (href !== "/" && location.pathname.startsWith(href)) return true;
    return false;
  };

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled 
        ? "bg-background/95 backdrop-blur-md border-b shadow-sm" 
        : "bg-transparent"
    }`}>
      <div className="container px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="relative">
              {/* Background circle for visibility */}
              <div 
                className={`absolute inset-0 rounded-full transition-all duration-300 ${isScrolled ? 'bg-gray-800' : 'bg-gray-400/20'}`}
                style={{
                  width: '32px',
                  height: '32px',
                  filter: 'blur(8px)',
                  transform: 'scale(1.2)',
                  zIndex: 0
                }}
              ></div>
              
              {/* Logo with contrasting colors */}
              <img 
                src="/develduos-logo.png" 
                alt="DevelDuos Logo" 
                className="h-8 w-8 object-contain relative z-10 transition-all duration-300"
                style={{
                  filter: isScrolled 
                    ? 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.7))' // White logo with white glow on gray background
                    : 'drop-shadow(0 0 6px rgba(0, 0, 0, 0.3))' // White logo with light black shadow
                }}
              />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-orange-600 via-orange-500 to-orange-700 bg-clip-text text-transparent">
              DevelDuos
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(item.href)
                    ? "text-primary"
                    : "text-white"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <a 
              href="https://wa.me/+918431500545?text=Hi! I need help with my academic project" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm">
                <MessageSquare className="mr-2 h-4 w-4" />
                WhatsApp
              </Button>
            </a>
            <Link to="/request">
              <Button size="sm" className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800">
                Get Project
              </Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[280px] sm:w-[300px]">
              <div className="flex items-center justify-between mb-8">
                <Link to="/" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
                  <div className="relative">
                    {/* Gray background circle for mobile menu */}
                    <div 
                      className="absolute inset-0 rounded-full bg-gray-700"
                      style={{
                        width: '32px',
                        height: '32px',
                        filter: 'blur(8px)',
                        transform: 'scale(1.2)',
                        zIndex: 0
                      }}
                    ></div>
                    
                    {/* White logo on gray background */}
                    <img 
                      src="/develduos-logo.png" 
                      alt="DevelDuos Logo" 
                      className="h-8 w-8 object-contain relative z-10"
                      style={{
                        filter: 'drop-shadow(0 0 4px rgba(255, 255, 255, 0.6))'
                      }}
                    />
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-orange-600 via-orange-500 to-orange-700 bg-clip-text text-transparent">
                    DevelDuos
                  </span>
                </Link>
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                  <X className="h-5 w-5" />
                </Button>
              </div>
              
              <nav className="flex flex-col space-y-4">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`text-lg font-medium transition-colors hover:text-primary ${
                      isActive(item.href)
                        ? "text-primary"
                        : "text-white"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <div className="mt-8 space-y-3">
                <a 
                  href="https://wa.me/+918431500545?text=Hi! I need help with my academic project" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="block"
                >
                  <Button variant="outline" className="w-full">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    WhatsApp Us
                  </Button>
                </a>
                <Link to="/request" onClick={() => setIsOpen(false)} className="block">
                  <Button className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800">
                    Get a Project
                  </Button>
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}