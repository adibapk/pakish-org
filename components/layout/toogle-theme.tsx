import { useTheme } from "next-themes";
import { Button } from "../ui/button";
import { Moon, Sun } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import { CHROME_COPY } from "@/lib/i18n/content";

export const ToggleTheme = ({ locale = "en" }: { locale?: Locale }) => {
  const copy = CHROME_COPY[locale];
  const { theme, setTheme } = useTheme();
  return (
    <Button
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      size="sm"
      variant="ghost"
      className="w-full justify-start"
    >
      <div className="flex gap-2 dark:hidden">
        <Moon className="size-5" />
        <span className="block lg:hidden">{copy.dark}</span>
      </div>

      <div className="dark:flex gap-2 hidden">
        <Sun className="size-5" />
        <span className="block lg:hidden">{copy.light}</span>
      </div>

      <span className="sr-only">{copy.toggleTheme}</span>
    </Button>
  );
};
