import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Cog, Github } from "lucide-react";
import { ThemeCustomizer } from "./theme-customizer";
import { Separator } from "./ui/separator";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512" {...props}>
        <path fill="currentColor" d="M488 261.8C488 403.3 381.5 512 244 512 111.3 512 0 398.5 0 256S111.3 0 244 0c73 0 134.3 29.3 179.5 73.8L369.3 128C338.4 99.8 298.3 80 244 80c-87.6 0-159.2 72.2-159.2 161.8s71.6 161.8 159.2 161.8c94.2 0 135.2-69.2 139.7-105.3H244v-66.5h239.9c2.5 13 4.1 27.2 4.1 42.5z"></path>
    </svg>
);


export function SettingsSheet() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open settings">
          <Cog className="h-6 w-6 text-muted-foreground transition-colors hover:text-foreground" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-[320px] sm:w-[400px]">
        <SheetHeader>
          <SheetTitle>Settings</SheetTitle>
          <SheetDescription>
            Customize your search experience and manage your account.
          </SheetDescription>
        </SheetHeader>
        <div className="py-8 space-y-8">
            <div className="space-y-4">
                <h3 className="font-semibold text-lg">Account</h3>
                <p className="text-sm text-muted-foreground">Sign in to sync your search history and preferences across devices.</p>
                <div className="space-y-2">
                    <Button variant="outline" className="w-full justify-center">
                        <GoogleIcon className="mr-2 h-4 w-4" />
                        Sign in with Google
                    </Button>
                    <Button variant="outline" className="w-full justify-center">
                        <Github className="mr-2 h-4 w-4" />
                        Sign in with GitHub
                    </Button>
                </div>
            </div>
            <Separator />
            <ThemeCustomizer />
        </div>
      </SheetContent>
    </Sheet>
  );
}
