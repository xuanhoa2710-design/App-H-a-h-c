import React, { useState } from 'react';
import {
  Atom,
  BookOpen,
  FileCheck,
  FlaskConical,
  Gamepad2,
  Library,
  LogIn,
  LogOut,
  Menu,
  Moon,
  Sun,
  UserCog,
  X,
} from 'lucide-react';
import type { AppSection, UserProfile } from '../types';

interface NavbarProps {
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  userProfile: UserProfile | null;
  authLoading: boolean;
  onSignIn: () => void;
  onSignOut: () => void;
  darkMode: boolean;
  onToggleDark: () => void;
}

const PRIMARY_LINKS: Array<{
  id: AppSection;
  label: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'dashboard', label: 'Trang chủ', mobileLabel: 'Trang chủ', icon: Atom },
  { id: 'curriculum', label: 'Bài học', mobileLabel: 'Bài học', icon: BookOpen },
  { id: 'virtual-lab', label: 'Phòng lab', mobileLabel: 'Thí nghiệm', icon: FlaskConical },
  { id: 'exams', label: 'Luyện thi', mobileLabel: 'Luyện thi', icon: FileCheck },
  { id: 'games', label: 'Trò chơi', mobileLabel: 'Trò chơi', icon: Gamepad2 },
];

const WORKSPACE_STRIP: Array<{ id: AppSection; label: string; icon: React.ComponentType<{ className?: string }> }> = [
  { id: 'dashboard', label: 'Tổng quan', icon: Atom },
  { id: 'curriculum', label: 'Kiến thức 10–11–12', icon: BookOpen },
  { id: 'exams', label: 'Ngân hàng đề', icon: FileCheck },
  { id: 'virtual-lab', label: 'Phòng thí nghiệm ảo', icon: FlaskConical },
  { id: 'library', label: 'Thư viện Hóa học', icon: Library },
  { id: 'games', label: 'Trò chơi Hóa học', icon: Gamepad2 },
  { id: 'management', label: 'Quản lý & Hồ sơ', icon: UserCog },
];

export function Navbar({
  activeSection,
  onNavigate,
  userProfile,
  authLoading,
  onSignIn,
  onSignOut,
  darkMode,
  onToggleDark,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (section: AppSection) => {
    onNavigate(section);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Strict 3-Zone Top Bar Contract (Compact 56px on mobile, 64px on desktop) */}
      <header className="sticky top-0 z-40 h-14 md:h-16 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-sky-200/80 dark:border-slate-800 shadow-2xs">
        <div className="max-w-[1440px] mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Zone 1: Brand Wordmark with Creator Attribution */}
          <button
            type="button"
            onClick={() => handleSelect('dashboard')}
            className="min-w-0 shrink flex items-center gap-2 sm:gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-600 rounded-md py-1"
          >
            <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg bg-gradient-to-br from-sky-700 to-cyan-600 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Atom className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <span className="flex flex-col leading-tight min-w-0">
              <span className="font-display text-sm sm:text-lg font-extrabold tracking-tight text-sky-950 dark:text-white truncate">
                Chemistry AI
              </span>
              <span className="text-[10px] sm:text-[11px] font-medium text-sky-700 dark:text-cyan-300/90 truncate">
                created by Trương Xuân Hòa
              </span>
            </span>
          </button>

          {/* Zone 2: 5 Concise Single-Line Navigation Links (Desktop & Tablet) */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden md:flex items-center gap-5 lg:gap-6 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            {PRIMARY_LINKS.map((link) => {
              const active = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleSelect(link.id)}
                  className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
                    active
                      ? 'text-sky-700 dark:text-cyan-400 border-sky-700 dark:border-cyan-400 font-semibold'
                      : 'border-transparent hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            {userProfile ? (
              <button
                type="button"
                onClick={() => handleSelect('management')}
                className="min-h-[38px] sm:min-h-[36px] px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-slate-900 hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 max-w-[120px] sm:max-w-[180px] truncate"
                title={userProfile.displayName}
              >
                {userProfile.displayName}
              </button>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={onSignIn}
                className="min-h-[38px] sm:min-h-[36px] inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-sky-700 hover:bg-sky-800 disabled:opacity-60 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5 shrink-0" />
                <span>{authLoading ? 'Đang kết nối...' : 'Đăng nhập'}</span>
              </button>
            )}

            <button
              type="button"
              aria-label="Mở trình đơn thêm"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
              className="md:hidden w-11 h-11 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900 text-slate-700 dark:text-slate-200 active:scale-95 transition-transform"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Non-sticky Workspace Sub-Bar (Desktop & Tablet quick module access + Theme Toggle) */}
      <div className="hidden md:block bg-sky-100/75 dark:bg-slate-900/80 border-b border-sky-200/80 dark:border-slate-800 backdrop-blur-xs">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {WORKSPACE_STRIP.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-all ${
                    isActive
                      ? 'bg-sky-700 text-white shadow-xs dark:bg-sky-600'
                      : 'text-sky-900/80 dark:text-slate-400 hover:text-sky-950 dark:hover:text-slate-100 hover:bg-white/80 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 shrink-0 text-xs text-slate-600 dark:text-slate-400">
            <button
              type="button"
              onClick={onToggleDark}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-sky-400 transition-colors whitespace-nowrap shrink-0"
            >
              {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-sky-700" />}
              <span>{darkMode ? 'Chế độ sáng' : 'Chế độ tối'}</span>
            </button>
            {userProfile && (
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md text-slate-500 hover:text-rose-600 dark:text-slate-400 dark:hover:text-rose-400 transition-colors whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Đăng xuất</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Full-Height Drawer for All Modules + Theme + Account */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-x-0 top-14 bottom-14 z-50 bg-white/98 dark:bg-slate-950/98 backdrop-blur-md overflow-y-auto p-4 border-t border-slate-200 dark:border-slate-800">
          <p className="px-2 pb-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            Tất cả chuyên mục học tập
          </p>
          <div className="space-y-1.5">
            {WORKSPACE_STRIP.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full min-h-[48px] flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-cyan-300 border border-sky-200 dark:border-sky-800'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onToggleDark}
              className="flex-1 min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm font-medium text-slate-700 dark:text-slate-200"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-sky-700" />}
              <span>{darkMode ? 'Giao diện sáng' : 'Giao diện tối'}</span>
            </button>
            {userProfile && (
              <button
                type="button"
                onClick={() => {
                  onSignOut();
                  setMobileOpen(false);
                }}
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-rose-200 dark:border-rose-900 text-sm font-medium text-rose-700 dark:text-rose-400"
              >
                <LogOut className="w-4 h-4" />
                <span>Đăng xuất</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* Fixed Mobile Bottom Tab Bar — Ergonomic Thumb-Zone Navigation (md:hidden) */}
      <nav
        aria-label="Điều hướng nhanh trên điện thoại"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-sky-200/80 dark:border-slate-800 pb-safe"
      >
        <div className="grid grid-cols-5 items-center h-14 px-1">
          {PRIMARY_LINKS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 rounded-lg transition-colors active:scale-95 ${
                  active
                    ? 'text-sky-700 dark:text-cyan-400 font-semibold'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon className={`w-5 h-5 ${active ? 'stroke-[2.3]' : 'stroke-[1.8]'}`} />
                <span className="text-[10px] leading-tight tracking-tight truncate max-w-full px-0.5">
                  {item.mobileLabel}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
