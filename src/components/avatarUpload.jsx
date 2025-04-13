"use client";

import { useRef } from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Camera } from "lucide-react";

export function AvatarUpload() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className="relative w-32 h-32 group cursor-pointer" onClick={handleClick}>
      <Avatar className="w-32 h-32">
        <AvatarImage
          src="https://github.com/shadcn.png"
          className="object-cover transition-all duration-300 group-hover:brightness-50"
        />
        <AvatarFallback>IMG</AvatarFallback>
      </Avatar>

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
        <Camera className="w-8 h-8 text-white" />
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
      />
    </div>
  );
}
