import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { Eye, EyeOff, ArrowRight } from "lucide-react"
import { useAuthStore } from "@/store/authStore"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"

export default function Login() {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!email || !password) {
      setError("Please fill in all fields.")
      return
    }

    // Hardcoded credentials
    if (email !== "intern@demo.com" || password !== "intern123") {
      setError("Invalid email or password.")
      return
    }

    setError("")
    setIsLoading(true)

    setTimeout(() => {
      login(remember)
      navigate("/board")
    }, 800)
  }

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background px-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-20%] left-[-10%] w-125 h-125 rounded-full bg-primary/4 blur-[100px]" />
      <div className="absolute bottom-[-15%] right-[-5%] w-100 h-100 rounded-full bg-primary/6 blur-[100px]" />
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "radial-gradient(circle, hsl(var(--foreground)) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Title */}
      <div className="w-full max-w-100 text-center mb-6">
        <h1 className="text-[32px] font-bold text-foreground tracking-tight">The Task Board.</h1>
      </div>

      <div className="w-full max-w-100 relative">
        {/* Glow behind card */}
        <div className="absolute -inset-1 rounded-4xl bg-linear-to-b from-primary/10 via-transparent to-primary/5 blur-sm" />

        <Card className="relative rounded-2xl border-border/80 shadow-[0_4px_24px_-4px_rgba(0,0,0,0.08),0_0_0_1px_rgba(0,0,0,0.02)]">
          {/* Accent line at top */}
          <div className="absolute top-0 left-8 right-8 h-0.5 bg-linear-to-r from-transparent via-primary/40 to-transparent rounded-full" />

          <CardContent className="p-8 sm:p-9">
            {/* Header */}
            <div className="mb-8 pt-2">
              <h1 className="text-[24px] font-bold text-foreground tracking-tight">
                Welcome back
              </h1>
              <p className="text-[14px] text-muted-foreground mt-1.5">
                Please enter your credentials to continue
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div className="space-y-2">
                <Label className="text-[13px] font-semibold">
                  Email address
                </Label>
                <Input
                  type="email"
                  placeholder="intern@demo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-11 px-4 rounded-xl border-border bg-accent/30 placeholder:text-muted-foreground/50 focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary/50 focus:bg-card transition-all duration-200"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <Label className="text-[13px] font-semibold">
                  Password
                </Label>
                <div className="relative">
                  <Input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-11 px-4 pr-11 rounded-xl border-border bg-accent/30 placeholder:text-muted-foreground/50 focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:border-primary/50 focus:bg-card transition-all duration-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-foreground transition-colors duration-150"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-destructive/6 border border-destructive/15">
                  <div className="w-1.5 h-1.5 rounded-full bg-destructive shrink-0" />
                  <p className="text-[13px] text-destructive font-medium">{error}</p>
                </div>
              )}

              {/* Remember me */}
              <div className="flex items-center gap-2.5 pt-0.5">
                <Checkbox
                  id="remember"
                  checked={remember}
                  onCheckedChange={(checked) => setRemember(Boolean(checked))}
                  className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                />
                <Label
                  htmlFor="remember"
                  className="text-[13px] text-muted-foreground font-normal cursor-pointer select-none"
                >
                  Remember me
                </Label>
              </div>

              {/* Submit */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-11 rounded-xl bg-foreground text-background text-sm font-semibold hover:bg-foreground/90 active:scale-[0.98] transition-all duration-200 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.2)] mt-1 group"
              >
                {isLoading ? (
                  <div className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin" />
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-0.5 transition-transform duration-200" />
                  </>
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}