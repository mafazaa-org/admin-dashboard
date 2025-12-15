import { FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/shared/hooks/useAuth";
import { useToast } from "@/shared/hooks/use-toast";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";

interface LocationState {
  from?: {
    pathname?: string;
  };
}

const LoginPage = () => {
  const { login, signupGuest } = useAuth();
  const { toast } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as LocationState | null;

  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const redirectAfterAuth = () => {
    const redirectTo = state?.from?.pathname && state.from.pathname !== "/login" ? state.from.pathname : "/";
    navigate(redirectTo, { replace: true });
  };

  const handleLogin = async (e: FormEvent) => {
    e.preventDefault();

    if (!name || !password) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال الاسم وكلمة المرور",
        variant: "destructive",
      });
      return;
    }

    try {
      setIsSubmitting(true);
      await login(name, password);
      redirectAfterAuth();
    } catch (error) {
      const message = error instanceof Error ? error.message : "فشل تسجيل الدخول";
      toast({
        title: "خطأ",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGuestSignup = async () => {
    try {
      setIsSubmitting(true);
      await signupGuest();
      redirectAfterAuth();
    } catch (error) {
      const message = error instanceof Error ? error.message : "فشل إنشاء جلسة الزائر";
      toast({
        title: "خطأ",
        description: message,
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-muted px-4">
      <div className="w-full max-w-md rounded-2xl border border-border/50 bg-card/80 p-8 shadow-xl backdrop-blur">
        <div className="mb-6 text-center">
          <h1 className="mb-2 text-2xl font-bold text-foreground">تسجيل الدخول إلى مفازة</h1>
          <p className="text-sm text-muted-foreground">
            قم بتسجيل الدخول بحسابك أو تابع كزائر لتجربة لوحة التحكم.
          </p>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div className="space-y-2 text-right">
            <label className="block text-sm font-medium text-foreground" htmlFor="name">
              الاسم
            </label>
            <Input
              id="name"
              dir="ltr"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="username"
              autoComplete="username"
              disabled={isSubmitting}
            />
          </div>

          <div className="space-y-2 text-right">
            <label className="block text-sm font-medium text-foreground" htmlFor="password">
              كلمة المرور
            </label>
            <Input
              id="password"
              type="password"
              dir="ltr"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              autoComplete="current-password"
              disabled={isSubmitting}
            />
          </div>

          <Button type="submit" className="mt-2 w-full" disabled={isSubmitting}>
            {isSubmitting ? "جاري تسجيل الدخول..." : "تسجيل الدخول"}
          </Button>
        </form>

        <div className="my-4 flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs text-muted-foreground">أو</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full"
          disabled={isSubmitting}
          onClick={handleGuestSignup}
        >
          {isSubmitting ? "جاري إنشاء جلسة الزائر..." : "المتابعة كزائر"}
        </Button>
      </div>
    </div>
  );
};

export default LoginPage;



