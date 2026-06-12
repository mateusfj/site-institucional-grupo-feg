import { AlertTriangle } from "lucide-react";
import Link from "next/link";

const notFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted px-4 w-full">
      <div className="flex flex-col items-center gap-4">
        <div className="text-6xl text-destructive">
          <AlertTriangle className="w-12 h-12" />
        </div>

        <h1 className="text-3xl font-bold">404 - Page not found</h1>
        <p className="text-muted-foreground">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <Link href="/" className="mt-4 cursor-pointer">
          Back to home
        </Link>
      </div>
    </div>
  );
};

export default notFound;
