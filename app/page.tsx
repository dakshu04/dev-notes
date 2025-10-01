import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans p-4 items-center justify-items-center min-h-screen bg-gray-600">
      <div className="text-white">
        Home Page
      </div>
      <div className="flex gap-4">
        <Link href="/sign-up">
          <Button variant="outline" className="cursor-pointer">Sign Up</Button>
        </Link>
        <Link href="/sign-in">
          <Button variant="outline" className="cursor-pointer">Sign In</Button>
        </Link>
      </div>
    </div>
  );
}
