"use client";

import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen max-w-5xl mx-auto flex flex-col items-center justify-center">
      <h2 className="text-6xl font-bold mb-2">Ohh !</h2>
      <p className="text-gray-400 mb-6">There is a Server Error</p>
      <Button
        variant={"secondary"}
        onClick={() => reset()}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
      >
        Try again
      </Button>
    </div>
  );
}
