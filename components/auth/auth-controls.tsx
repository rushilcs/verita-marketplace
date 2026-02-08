"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Moon, Sun, User } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";

export function AuthControls() {
  const [isAuthed, setIsAuthed] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const isDark = theme === "dark";

  React.useEffect(() => {
    const email = document.cookie
      .split("; ")
      .find((row) => row.startsWith("verita_email="));
    setIsAuthed(Boolean(email));
  }, []);

  const onSignOut = async () => {
    await fetch("/dev/session/clear", { method: "POST" });
    router.push("/dev/sign-in");
  };

  if (!isAuthed) {
    return (
      <Button variant="secondary" size="sm" asChild>
        <Link href="/dev/sign-in">Dev Sign In</Link>
      </Button>
    );
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="secondary"
          size="sm"
          className="h-9 w-9 rounded-full p-0"
          aria-label="Profile Menu"
        >
          <User className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="min-w-[170px] data-[state=open]:animate-in data-[state=open]:slide-in-from-top-1 data-[state=closed]:animate-out data-[state=closed]:slide-out-to-top-1"
      >
        <DropdownMenuItem asChild>
          <Link href="/profile">Profile</Link>
        </DropdownMenuItem>
        <DropdownMenuItem
          onSelect={() => setTheme(isDark ? "light" : "dark")}
          className="flex items-center gap-2"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          {isDark ? "Light Mode" : "Dark Mode"}
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={onSignOut}>Sign Out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
