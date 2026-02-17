import { Plus, RotateCcw, LogOut, User, Sun, Moon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/store/authStore";
import { useThemeStore } from "@/store/themeStore";

interface BoardHeaderProps {
  onAddTask: () => void;
  onReset: () => void;
}

export default function BoardHeader({ onAddTask, onReset }: BoardHeaderProps) {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleToggleTheme = () => {
    const { toggleTheme } = useThemeStore.getState();
    toggleTheme();
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      <h1 className="text-[24px] font-bold text-foreground tracking-tight">The Task Board.</h1>
      <div className="flex flex-col items-end gap-2">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onAddTask}
            className="h-10 px-4 rounded-xl bg-foreground text-background text-sm font-semibold hover:bg-foreground/90 active:scale-[0.98] transition-all duration-200 flex items-center gap-2 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.2)]"
          >
            <Plus className="w-4 h-4" />
            Add Task
          </button>
          <button
            onClick={onReset}
            className="h-10 px-4 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-accent/50 transition-colors flex items-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="flex items-center gap-2.5 h-10 px-3 rounded-xl hover:bg-accent/50 transition-colors">
                <span className="text-[13px] text-muted-foreground hidden sm:inline">intern@demo.com</span>
                <div className="w-8 h-8 rounded-full bg-foreground/10 border border-border flex items-center justify-center">
                  <User className="w-4 h-4 text-foreground" />
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52 rounded-xl">
              <div className="px-3 py-2">
                <p className="text-[13px] font-semibold text-foreground">intern@demo.com</p>
                <p className="text-[11px] text-muted-foreground">Signed in</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout} className="gap-2 text-destructive focus:text-destructive cursor-pointer">
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <button
          onClick={handleToggleTheme}
          className="h-8 px-3 rounded-xl border border-border flex items-center gap-2 text-[12px] font-medium text-muted-foreground hover:bg-accent/50 transition-colors"
          aria-label="Toggle theme"
        >
          <Sun className="w-3.5 h-3.5 hidden dark:block" />
          <Moon className="w-3.5 h-3.5 block dark:hidden" />
          <span className="block dark:hidden">Dark</span>
          <span className="hidden dark:block">Light</span>
        </button>
      </div>
    </div>
  );
}
