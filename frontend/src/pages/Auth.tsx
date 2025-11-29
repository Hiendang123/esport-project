import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

const authSchema = z.object({
  email: z.string().trim().email({ message: "Email không hợp lệ" }).max(255),
  password: z.string().min(6, { message: "Mật khẩu phải có ít nhất 6 ký tự" }).max(100),
  username: z.string().trim().min(3, { message: "Tên game thủ phải có ít nhất 3 ký tự" }).max(50).optional(),
});

type AuthFormData = z.infer<typeof authSchema>;

const Auth = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isSignUp, setIsSignUp] = useState(() => searchParams.get("mode") === "signup");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const form = useForm<AuthFormData>({
    resolver: zodResolver(authSchema),
    defaultValues: {
      email: "",
      password: "",
      username: "",
    },
  });

  useEffect(() => {
    const mode = searchParams.get("mode");
    if (mode === "signup") {
      setIsSignUp(true);
    } else if (mode === "signin") {
      setIsSignUp(false);
    }
  }, [searchParams]);

  useEffect(() => {
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        navigate("/");
      }
    };
    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        navigate("/");
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const onSubmit = async (data: AuthFormData) => {
    setLoading(true);
    try {
      if (isSignUp) {
        const { error } = await supabase.auth.signUp({
          email: data.email,
          password: data.password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: {
              username: data.username || data.email.split('@')[0],
            }
          }
        });

        if (error) {
          if (error.message.includes("already registered")) {
            toast({
              title: "Email đã được đăng ký",
              description: "Vui lòng đăng nhập hoặc sử dụng email khác",
              variant: "destructive",
            });
          } else {
            throw error;
          }
        } else {
          toast({
            title: "Đăng ký thành công!",
            description: "Chào mừng game thủ mới!",
          });
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: data.email,
          password: data.password,
        });

        if (error) {
          if (error.message.includes("Invalid login credentials")) {
            toast({
              title: "Đăng nhập thất bại",
              description: "Email hoặc mật khẩu không chính xác",
              variant: "destructive",
            });
          } else {
            throw error;
          }
        } else {
          toast({
            title: "Đăng nhập thành công!",
            description: "Chào mừng trở lại!",
          });
        }
      }
    } catch (error: any) {
      toast({
        title: "Có lỗi xảy ra",
        description: error.message,
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    const nextMode = isSignUp ? "signin" : "signup";
    setIsSignUp(!isSignUp);
    setSearchParams({ mode: nextMode });
    form.reset();
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,hsl(var(--neon-cyan)/0.1)_0%,transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,hsl(var(--neon-purple)/0.1)_0%,transparent_50%)]" />
      
      <Card className="w-full max-w-md p-8 relative bg-card/80 backdrop-blur-xl border-primary/20 shadow-[0_0_40px_hsl(var(--neon-cyan)/0.2)]">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-display font-bold glow-cyan mb-2">
            {isSignUp ? "ĐĂNG KÝ" : "ĐĂNG NHẬP"}
          </h1>
          <p className="text-muted-foreground">
            {isSignUp ? "Tạo tài khoản game thủ mới" : "Chào mừng trở lại"}
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input 
                      type="email" 
                      placeholder="player@esports.com" 
                      className="bg-background/50 border-primary/30 focus:border-primary"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {isSignUp && (
              <FormField
                control={form.control}
                name="username"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tên game thủ</FormLabel>
                    <FormControl>
                      <Input 
                        placeholder="ProGamer123" 
                        className="bg-background/50 border-primary/30 focus:border-primary"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mật khẩu</FormLabel>
                  <FormControl>
                    <Input 
                      type="password" 
                      placeholder="••••••••" 
                      className="bg-background/50 border-primary/30 focus:border-primary"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-display font-bold text-lg py-6 shadow-[0_0_20px_hsl(var(--neon-cyan)/0.4)] hover:shadow-[0_0_30px_hsl(var(--neon-cyan)/0.6)] transition-all"
              disabled={loading}
            >
              {loading ? "Đang xử lý..." : (isSignUp ? "ĐĂNG KÝ" : "ĐĂNG NHẬP")}
            </Button>
          </form>
        </Form>

        <div className="mt-6 text-center">
          <button
            onClick={toggleMode}
            className="text-primary hover:text-primary/80 transition-colors"
          >
            {isSignUp ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Đăng ký"}
          </button>
        </div>
      </Card>
    </div>
  );
};

export default Auth;
