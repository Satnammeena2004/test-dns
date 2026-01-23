import { AuroraText } from "@/components/ui/aurora-text";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen max-w-5xl flex flex-col justify-center items-center mx-auto">
        <AuroraText className="text-8xl font-bold mb-3">404</AuroraText>
      <h2 className="text-5xl font-bold text-zinc-900 dark:text-gray-100 mb-2">Not Found</h2>
      <p className="text-gray-400 mb-6">Could not find requested resource</p>
      <Link className="underline text-sky-400" href="/">Return Home</Link>
    </div>
  );
}
