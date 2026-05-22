"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Bell, LogOut } from "lucide-react";

import { useAuth } from "@/hooks/use-auth";
import { signOutUser } from "@/lib/firebase-auth";
import { getFullName } from "@/lib/users";
import avatar from "@/estateagents/RealEstateAgent01.jpg";

export type TopHeaderProps = {
  leading?: React.ReactNode;
};

export const TopHeader = ({ leading }: TopHeaderProps) => {
  const router = useRouter();
  const { user, profile } = useAuth();
  const name = getFullName(profile, user);
  const email = profile?.email ?? user?.email ?? "";

  const handleLogout = async () => {
    try {
      await signOutUser();
    } finally {
      router.replace("/sign-in");
    }
  };

  return (
    <header className="flex shrink-0 items-center justify-between gap-4 border-b border-border bg-card px-5 py-3.5 text-foreground md:px-8 md:py-4">
      <div className="flex min-w-0 flex-1 items-center gap-3">{leading}</div>

      <div className="flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          className="transition-base relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm hover:bg-muted"
          aria-label="Notifications"
        >
          <Bell className="h-[18px] w-[18px]" strokeWidth={1.5} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-primary ring-2 ring-card" />
        </button>

        <div className="mx-0.5 h-8 w-px shrink-0 bg-border" aria-hidden />

        <div className="hidden text-right sm:block">
          <div className="text-sm font-bold leading-tight text-foreground">{name}</div>
          <div className="text-xs font-normal leading-tight text-muted-foreground">{email}</div>
        </div>

        <Image
          src={avatar}
          alt="S&R Estate Agents admin"
          width={40}
          height={40}
          className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-primary/40 ring-offset-2 ring-offset-card"
        />

        <button
          type="button"
          onClick={handleLogout}
          className="transition-base inline-flex h-10 items-center gap-2 rounded-full bg-secondary px-3.5 text-sm font-medium text-secondary-foreground shadow-sm hover:opacity-90 sm:px-4"
        >
          <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden />
          <span className="hidden sm:inline">Log out</span>
        </button>
      </div>
    </header>
  );
};
