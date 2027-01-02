import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  BarChart3,
  BookOpen,
  CalendarDays,
  Crown,
  Download,
  FileCheck2,
  Flame,
  LayoutDashboard,
  Library,
  LogOut,
  Menu,
  ShieldCheck,
  Sparkles,
  UserCircle2,
  X,
} from "lucide-react";
import { NeetflareLogo } from "@/components/brand/NeetflareLogo";
import { ExamStatusBanner } from "@/components/layout/ExamStatusBanner";
import { Badge } from "@/components/ui/badge";
import { cn, getTodayISTLabel } from "@/lib/utils";
import { BUSINESS_CONFIG } from "@/config/businessConfig";
import { useAuth } from "@/contexts/AuthContext";
import { getSubscriptionBadgeMeta } from "@/services/userService";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
}

const NAV_ITEMS = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/app/subjects", label: "Subjects", icon: BookOpen, end: false },
  { to: "/app/planner", label: "Study Planner", icon: CalendarDays, end: false },
  { to: "/app/revision", label: "Revision Engine", icon: Flame, end: false },
  { to: "/app/questions", label: "Questions & PYQs", icon: Library, end: false },
  { to: "/app/tests", label: "Mock Tests", icon: FileCheck2, end: false },
  { to: "/app/mentor", label: "AI Mentor", icon: Sparkles, end: false },
  { to: "/app/analytics", label: "Analytics", icon: BarChart3, end: false },
  { to: "/app/profile", label: "Profile", icon: UserCircle2, end: false },
];

const MOBILE_BOTTOM_ITEMS = NAV_ITEMS.slice(0, 5);

export function AppShell() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    return (
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as { standalone?: boolean }).standalone)
    );
  });
  const [installBannerDismissed, setInstallBannerDismissed] = useState<boolean>(() => {
    try {
      return localStorage.getItem("nf_install_banner_dismissed") === "1";
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    const onAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };
    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onAppInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onAppInstalled);
    };
  }, []);

  async function handleInstallApp() {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === "accepted") {
      setIsInstalled(true);
    }
    setDeferredPrompt(null);
  }

  function dismissInstallBanner() {
    setInstallBannerDismissed(true);
    try {
      localStorage.setItem("nf_install_banner_dismissed", "1");
    } catch {
      // ignore storage restrictions
    }
  }
  const { profile, effectiveSubscriptionStatus, isAdmin, signOut } = useAuth();
  const navigate = useNavigate();

  const subMeta = getSubscriptionBadgeMeta(effectiveSubscriptionStatus);

  async function handleSignOut() {
    await signOut();
    navigate("/", { replace: true });
  }

  return (
    <div className="min-h-screen w-full max-w-[100vw] overflow-x-clip bg-[#FAFAFA] text-[#171717] flex flex-col">
      <ExamStatusBanner />

      {!isInstalled && deferredPrompt && !installBannerDismissed && (
        <div className="border-b border-neutral-200 bg-[#171717] px-3.5 py-2 text-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <Download className="h-4 w-4 shrink-0 text-[#FBBF24]" />
              <span className="truncate">
                Install <strong>NEETFLARE 2027</strong> as a full-screen app (no browser tabs)
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => void handleInstallApp()}
                className="rounded-lg bg-[#F97316] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#EA580C]"
              >
                Install App
              </button>
              <button
                type="button"
                onClick={dismissInstallBanner}
                aria-label="Dismiss install banner"
                className="inline-flex h-6 w-6 items-center justify-center rounded-md text-neutral-400 hover:bg-white/10 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-1 min-h-0">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-neutral-200/80 lg:bg-white">
          <div className="flex h-16 items-center px-5 border-b border-neutral-100">
            <Link to="/app" aria-label="NEETFLARE Dashboard">
              <NeetflareLogo />
            </Link>
          </div>

          <nav className="flex-1 space-y-1 p-3 overflow-y-auto" aria-label="Student Workspace">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  className={({ isActive }) =>
                    cn(
                      "flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-[#FFF7ED] text-[#171717] font-semibold ring-1 ring-[#F97316]/25"
                        : "text-neutral-600 hover:bg-neutral-100/80 hover:text-[#171717]"
                    )
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon
                        className={cn(
                          "h-4 w-4 shrink-0",
                          isActive ? "text-[#F97316]" : "text-neutral-400"
                        )}
                      />
                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              );
            })}

            {isAdmin && (
              <NavLink
                to="/app/admin"
                className={({ isActive }) =>
                  cn(
                    "mt-2 flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors border",
                    isActive
                      ? "bg-[#171717] text-white border-[#171717]"
                      : "bg-orange-50/70 text-[#171717] border-orange-200 hover:bg-orange-50"
                  )
                }
              >
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#F97316]" />
                <span>Admin Dashboard</span>
              </NavLink>
            )}
          </nav>

          <div className="p-3 border-t border-neutral-100 space-y-2.5">
            {effectiveSubscriptionStatus !== "active" && !isAdmin && (
              <Link
                to="/app/upgrade"
                className="block rounded-2xl bg-[#171717] p-4 text-white transition-transform hover:scale-[1.01]"
              >
                <div className="flex items-center gap-2 text-xs font-semibold text-[#FBBF24]">
                  <Crown className="h-3.5 w-3.5" />
                  <span>NEET 2027 Premium</span>
                </div>
                <p className="mt-1.5 text-xs text-neutral-300 leading-relaxed">
                  {BUSINESS_CONFIG.subscription.formattedPrice} for 6 calendar months. Manual UPI
                  verification.
                </p>
              </Link>
            )}

            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-neutral-600 hover:bg-neutral-100 hover:text-[#171717]"
            >
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Content Column */}
        <div className="flex flex-1 flex-col min-w-0">
          {/* Top Header */}
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-neutral-200/80 bg-white/90 px-4 backdrop-blur-md lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-neutral-700 hover:bg-neutral-50 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div className="lg:hidden">
                <Link to="/app" aria-label="NEETFLARE Dashboard">
                  <NeetflareLogo compact />
                </Link>
              </div>
              <div className="hidden sm:block">
                <p className="text-xs font-medium text-neutral-500">
                  {getTodayISTLabel()} · IST
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Badge variant={subMeta.tone}>{subMeta.label}</Badge>
              <Link
                to="/app/profile"
                className="inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#171717] hover:bg-neutral-50"
              >
                <span className="max-w-[120px] truncate">
                  {profile?.name || "Student"}
                </span>
              </Link>
            </div>
          </header>

          {/* Page Content */}
          <main className="flex-1 min-w-0 w-full max-w-6xl mx-auto p-3.5 pb-24 sm:p-6 lg:p-8 lg:pb-10 overflow-x-clip">
            <Outlet />
          </main>
        </div>
      </div>

      {/* Mobile Slide-Over Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-white shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-neutral-100 px-5">
              <NeetflareLogo />
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-neutral-500 hover:bg-neutral-100"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {profile && (
              <div className="border-b border-neutral-100 px-5 py-3 bg-[#FAFAFA]">
                <p className="text-sm font-semibold text-[#171717] truncate">{profile.name}</p>
                <p className="text-xs text-neutral-500 truncate">{profile.email}</p>
              </div>
            )}

            <nav className="flex-1 space-y-1 p-3 overflow-y-auto">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium",
                        isActive
                          ? "bg-[#FFF7ED] text-[#171717] font-semibold ring-1 ring-[#F97316]/25"
                          : "text-neutral-700 hover:bg-neutral-100"
                      )
                    }
                  >
                    <Icon className="h-4 w-4 text-[#F97316]" />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}

              {isAdmin && (
                <NavLink
                  to="/app/admin"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-2 flex items-center gap-3 rounded-xl border border-orange-200 bg-orange-50/70 px-3.5 py-3 text-sm font-semibold text-[#171717]"
                >
                  <ShieldCheck className="h-4 w-4 text-[#F97316]" />
                  <span>Admin Dashboard</span>
                </NavLink>
              )}

              {!isInstalled && deferredPrompt && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    void handleInstallApp();
                  }}
                  className="mt-2 flex w-full items-center gap-3 rounded-xl border border-[#F97316]/30 bg-[#FFF7ED] px-3.5 py-3 text-sm font-semibold text-[#C2410C]"
                >
                  <Download className="h-4 w-4 text-[#F97316]" />
                  <span>Install NEETFLARE App</span>
                </button>
              )}

              {effectiveSubscriptionStatus !== "active" && !isAdmin && (
                <NavLink
                  to="/app/upgrade"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-3 flex items-center gap-3 rounded-xl bg-[#171717] px-3.5 py-3 text-sm font-semibold text-white"
                >
                  <Crown className="h-4 w-4 text-[#FBBF24]" />
                  <span>Upgrade to Premium ({BUSINESS_CONFIG.subscription.formattedPrice})</span>
                </NavLink>
              )}
            </nav>

            <div className="border-t border-neutral-100 p-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  void handleSignOut();
                }}
                className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-neutral-700 hover:bg-neutral-100"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile & Tablet Bottom Navigation Bar */}
      <nav
        className="fixed bottom-0 left-0 right-0 w-full max-w-[100vw] z-30 border-t border-neutral-200 bg-white/95 backdrop-blur-md lg:hidden"
        aria-label="Mobile Navigation"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto">
          {MOBILE_BOTTOM_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center justify-center gap-1 text-[11px] font-medium",
                    isActive ? "text-[#F97316]" : "text-neutral-500"
                  )
                }
              >
                <Icon className="h-5 w-5" />
                <span className="truncate max-w-[68px]">{item.label.split(" ")[0]}</span>
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
