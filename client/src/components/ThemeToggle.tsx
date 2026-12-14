import { Moon, Sun } from "lucide-react";
import Button from "./Button";
import { useTheme } from "../hooks/useTheme";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextThemeLabel = theme === "dark" ? "claro" : "escuro";

  return (
    <Button
      variant="outline"
      size="icon"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Ativar tema ${nextThemeLabel}`}
      title={`Ativar tema ${nextThemeLabel}`}
    >
      {theme === "dark" ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
    </Button>
  );
}
