'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, BookOpen, GraduationCap, RotateCcw, Gamepad2, ClipboardList, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ThemeToggle } from './ThemeToggle';
import { LanguageSwitch } from './LanguageSwitch';
import { ProfileSwitch } from './ProfileSwitch';
import { useProfileStore } from '@/lib/profile';
import { useLang } from '@/lib/learning/language';

const LINKS = [
  { href: '/', label: 'Главная', icon: Home },
  { href: '/topics', label: 'Темы', icon: BookOpen },
  { href: '/lessons', label: 'Уроки', icon: GraduationCap },
  { href: '/review', label: 'Повторение', icon: RotateCcw },
  { href: '/games', label: 'Игры', icon: Gamepad2 },
  { href: '/homework', label: 'Домашка', icon: ClipboardList },
  { href: '/progress', label: 'Прогресс', icon: BarChart3 },
];

function isActive(pathname: string, href: string): boolean {
  return href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
}

export function Nav() {
  const pathname = usePathname();
  const { lang, appName } = useLang();
  const profile = useProfileStore((s) => s.profile);
  // Homework comes from Jay's English teacher only.
  const links = LINKS.filter((l) => (lang === 'en' && profile === 'jay') || l.href !== '/homework');

  return (
    <>
      <nav className="hidden md:flex md:w-56 md:flex-col md:gap-1 md:border-r md:bg-white/50 md:p-4 md:backdrop-blur dark:md:bg-black/30">
        <div className="mb-4 flex items-center justify-between px-2">
          <span className="text-gradient text-xl font-extrabold">{appName}</span>
          <ThemeToggle />
        </div>
        <ProfileSwitch className="mb-2 self-start" />`n        <LanguageSwitch className="mb-3 self-start" />
        {links.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'flex items-center gap-2 rounded-xl px-3 py-2 text-sm hover:bg-violet-100/60 dark:hover:bg-violet-500/10',
                active && 'bg-gradient-to-r from-violet-600 to-pink-500 font-semibold text-white shadow-md shadow-pink-500/20 hover:bg-none'
              )}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>
      <nav className="safe-bottom fixed inset-x-0 bottom-0 z-10 flex justify-around border-t bg-white/90 px-1 pt-1 backdrop-blur md:hidden dark:bg-black/80">
        {links.map(({ href, label, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? 'page' : undefined}
              className={cn('flex min-w-0 flex-1 flex-col items-center gap-0.5 rounded-lg px-0.5 py-1 text-[10px] leading-tight', active && 'text-violet-600 dark:text-pink-300')}
            >
              <Icon size={20} />
              {label}
            </Link>
          );
        })}
      </nav>
    </>
  );
}
