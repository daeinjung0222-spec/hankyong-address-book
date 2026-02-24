import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, GraduationCap, Users, Info, Home, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ROUTE_PATHS } from '@/lib/index';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { IMAGES } from '@/assets/images';

interface LayoutProps {
  children: React.ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar on route change for mobile
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  const navigation = [
    { name: '홈', href: ROUTE_PATHS.HOME, icon: Home },
    { name: '주소록', href: ROUTE_PATHS.CONTACTS, icon: Users },
    { name: '소개', href: ROUTE_PATHS.ABOUT, icon: Info },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full h-16 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="container mx-auto h-full px-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            >
              {isSidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <Link to={ROUTE_PATHS.HOME} className="flex items-center gap-2 group">
              <div className="bg-primary p-1.5 rounded-lg transition-transform group-hover:scale-110">
                <GraduationCap className="h-6 w-6 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold tracking-tight text-foreground hidden sm:inline-block">
                한기대 동문 주소록
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) =>
                  cn(
                    "px-4 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                  )
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <div className="text-xs text-muted-foreground hidden lg:block font-mono">
              © 2026 KOREATECH Alumni
            </div>
          </div>
        </div>
      </header>

      <div className="flex flex-1 container mx-auto px-4">
        {/* Sidebar Desktop */}
        <aside className="hidden lg:block w-64 py-8 border-r border-border shrink-0">
          <div className="sticky top-24 space-y-6">
            <div className="space-y-1">
              <h3 className="px-4 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                네비게이션
              </h3>
              <div className="space-y-1">
                {navigation.map((item) => (
                  <NavLink
                    key={item.name}
                    to={item.href}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 px-4 py-2 text-sm font-medium rounded-lg transition-all",
                        isActive
                          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                          : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                      )
                    }
                  >
                    <item.icon className="h-4 w-4" />
                    {item.name}
                    {location.pathname === item.href && (
                      <motion.div
                        layoutId="sidebar-active"
                        className="ml-auto"
                        initial={{ opacity: 0, x: -5 }}
                        animate={{ opacity: 1, x: 0 }}
                      >
                        <ChevronRight className="h-4 w-4" />
                      </motion.div>
                    )}
                  </NavLink>
                ))}
              </div>
            </div>

            <Separator className="mx-4" />

            <div className="px-4">
              <div className="rounded-2xl overflow-hidden relative group aspect-video">
                <img
                  src={IMAGES.UNIVERSITY_1}
                  alt="KOREATECH"
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                  <p className="text-[10px] text-white/90 font-medium">
                    한국기술교육대학교<br />기술과 교육의 조화
                  </p>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Sidebar Mobile Overlay */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
              />
              <motion.aside
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed inset-y-0 left-0 z-50 w-72 bg-card border-r border-border lg:hidden shadow-2xl flex flex-col"
              >
                <div className="h-16 flex items-center px-6 border-b border-border">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-6 w-6 text-primary" />
                    <span className="font-bold text-lg">한기대 주소록</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="ml-auto"
                    onClick={() => setIsSidebarOpen(false)}
                  >
                    <X className="h-5 w-5" />
                  </Button>
                </div>
                <ScrollArea className="flex-1 p-6">
                  <div className="space-y-6">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold text-muted-foreground uppercase mb-2">메뉴</p>
                      {navigation.map((item) => (
                        <NavLink
                          key={item.name}
                          to={item.href}
                          className={({ isActive }) =>
                            cn(
                              "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                              isActive
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-accent"
                            )
                          }
                        >
                          <item.icon className="h-5 w-5" />
                          {item.name}
                        </NavLink>
                      ))}
                    </div>
                  </div>
                </ScrollArea>
                <div className="p-6 border-t border-border">
                  <p className="text-xs text-center text-muted-foreground">
                    © 2026 KOREATECH Alumni Network
                  </p>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 py-8 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Footer (Simplified) */}
      <footer className="mt-auto border-t border-border bg-muted/30 py-6">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <GraduationCap className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground font-medium">한국기술교육대학교 동문 네트워크</span>
          </div>
          <div className="text-xs text-muted-foreground">
            본 서비스는 한기대 동문들의 원활한 소통과 정보 공유를 위해 운영됩니다. | 2026
          </div>
        </div>
      </footer>
    </div>
  );
}
