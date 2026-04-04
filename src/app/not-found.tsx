import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center px-6 text-center">
      <h1 className="text-4xl text-white mb-2">Page not found</h1>
      <p className="text-slate-400 mb-8 max-w-md">
        The page you are looking for does not exist or has been moved.
      </p>
      <Button className="bg-blue-600 hover:bg-blue-700" asChild>
        <Link href="/home">Back to home</Link>
      </Button>
    </div>
  );
}
