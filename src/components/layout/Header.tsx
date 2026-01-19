import { Dumbbell } from "lucide-react";
import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <Dumbbell className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block font-headline">
              FitStart
            </span>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center space-x-2 sm:space-x-6 text-sm font-medium">
            <Link
              href="#programs"
              className="transition-colors hover:text-primary"
            >
              Programs
            </Link>
            <Link
              href="#ai-trainer"
              className="transition-colors hover:text-primary"
            >
              AI Trainer
            </Link>
            <Link
              href="#contact"
              className="transition-colors hover:text-primary"
            >
              Contact
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
