"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";

export function ModeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <Button
    className="absolute top-2 right-4 z-10"
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme==="light" ? "dark" : "light")}
    >
      {theme === "dark" ? (
        <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90 text-yellow-400 bg-amber-700"  />
      ) : (
        <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0 text-gray-900" />
      )}
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}
