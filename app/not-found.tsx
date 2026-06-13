"use client";
import Image from "next/image";

const NotFound = () => {
  return (
    <div className="flex justify-center">
      <Image
        alt="error page"
        src="/Not-Found-Page.jpg"
        width="1200"
        height="0"
        loading="eager"
      />
    </div>
  );
};

export default NotFound;
