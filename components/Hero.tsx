import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import Image from "next/image";

export function Hero() {
  return (
    <section id="home" className="pt-0 pb-12 sm:pb-16 lg:pt-0 lg:pb-20">
      {/* Mobile: Full width image */}
      <div className="block lg:hidden">
        <div className="relative">
          <Image
            src="/ConCungxFWF.jpeg"
            alt="Trẻ hóa làn da với công nghệ Meso"
            className="object-cover w-full h-auto"
            width={650}
            height={500}
            priority
          />
          {/* Floating elements */}
          <div className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full p-2 shadow-lg animate-pulse">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
        </div>
      </div>

      {/* Desktop: Original layout */}
      <div className="hidden lg:block">
        <div className="relative w-full aspect-[16/9] overflow-hidden shadow-2xl rounded-3xl bg-white">
          <Image
            src="/ConCungxFWF.jpeg"
            alt="Trẻ hóa làn da với công nghệ Meso"
            fill
            sizes="(min-width: 1024px) 1200px"
            className="object-contain"
            priority
          />
          

          <div className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full p-2 shadow-lg animate-pulse">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </section>
  );
}
