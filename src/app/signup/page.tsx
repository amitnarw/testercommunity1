import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FloatingLabelInput } from "@/components/FloatingLabelInput";
import Link from "next/link";
import { TestTube2 } from "lucide-react";
import { Github, Key } from "lucide-react";

export default function SignUpPage() {
  return (
    <div className="py-24 sm:py-32 flex items-center justify-center bg-secondary">
      <Card className="max-w-md w-full mx-4">
        <CardHeader className="text-center">
           <Link href="/" className="flex items-center gap-2 justify-center mb-6" aria-label="TestersCommunity homepage">
            <TestTube2 className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-foreground font-display">
              TestersCommunity
            </span>
          </Link>
          <CardTitle className="text-3xl font-display">Create an Account</CardTitle>
          <CardDescription className="text-base">Start your journey with us. It's free to get started.</CardDescription>
        </CardHeader>
        <CardContent className="px-8 pb-8 space-y-6">
            <form className="space-y-6">
                <FloatingLabelInput id="name" type="text" placeholder=" " label="Your Name" />
                <FloatingLabelInput id="email" type="email" placeholder=" " label="Email Address" />
                <FloatingLabelInput id="password" type="password" placeholder=" " label="Password" />
                <Button type="submit" size="lg" className="w-full">Create Account</Button>
            </form>

            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">Or sign up with</span>
                </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
                <Button variant="outline"><Github className="mr-2 h-4 w-4" /> Github</Button>
                <Button variant="outline"><Key className="mr-2 h-4 w-4" /> Google</Button>
            </div>
            
            <p className="text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link href="/login" className="font-semibold text-primary hover:underline">
                    Log In
                </Link>
            </p>
        </CardContent>
      </Card>
    </div>
  );
}
