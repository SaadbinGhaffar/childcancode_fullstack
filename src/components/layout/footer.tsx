import { Rocket } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t py-6 md:py-0">
      <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-2">
          <Rocket className="h-6 w-6 text-accent hidden md:block" />
          <p className="text-center text-sm leading-loose md:text-left">
            &copy; {new Date().getFullYear()} ChildCanCode. All Rights Reserved.
          </p>
        </div>
        <p className="text-center text-sm text-muted-foreground">
          Built with ❤️ by your friendly neighborhood AI.
        </p>
      </div>
    </footer>
  );
}
