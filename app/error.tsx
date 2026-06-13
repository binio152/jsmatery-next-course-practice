"use client"; // Error boundaries must be Client Components

import Image from "next/image";
import { useEffect } from "react";

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col justify-center">
      <Image
        alt="error page"
        src="/Error-Page.gif"
        width="1000"
        height="800"
        loading="eager"
        className="w-auto h-auto"
      />
      <div className="flex justify-center -mt-30">
        <button
          className="rounded-lg bg-rose-400 text-stone-100 px-6 py-3 text-xl font-semibold w-content hover:cursor-pointer"
          onClick={
            // Attempt to recover by re-fetching and re-rendering the segment
            () => unstable_retry()
          }
        >
          Try again
        </button>
      </div>
    </div>
  );
}
