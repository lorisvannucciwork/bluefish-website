"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

export default function AboutSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Play the chef video only while it is on screen (it downloads only then too).
  // Visitors who ask for less motion see the still cover instead.
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!reduceMotion.matches) video.play().catch(() => {});
        } else if (!video.paused) {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="about"
      aria-labelledby="section-heading-about"
      className="py-28 bg-[#FAF7F2] border-b border-[#C68B59]/20 relative overflow-hidden"
    >
      {/* Subtle Boho Organic Background Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E8F2F8]/60 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#F3ECE2]/80 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Narrative Column - Boho Editorial Style */}
          <div className="lg:col-span-6 flex flex-col space-y-7">
            {/* Editorial Boho Heading */}
            <div>
              <h2
                id="section-heading-about"
                className="font-heading whitespace-nowrap text-[clamp(1.375rem,8.6vw,1.875rem)] sm:text-5xl lg:text-[clamp(2.25rem,4vw,3rem)] text-[#0B203B] leading-[1.15] font-normal"
              >
                {/* Always one line: the size shrinks a little where the column is narrow
                    (the line is about 9.2x its font size wide) */}
                Sushi, <span className="italic font-serif text-[#C68B59]">Seafood</span> &amp; Seaview
              </h2>
            </div>

            {/* Narrative Text */}
            <div
              className="space-y-4 text-[#0B203B]/85 text-lg sm:text-xl leading-relaxed font-normal font-arapey"
              style={{ fontFamily: "var(--font-arapey), Georgia, serif" }}
            >
              <p>
                Perched right on the Red Sea shore in Port Ghalib, <strong>Blue Fish</strong> is where fresh
                sushi meets an unforgettable sea view. Enjoy expertly crafted rolls, nigiri, and sashimi made
                from the freshest ingredients, all served just steps from the sparkling water.
              </p>
              <p>
                Whether you&apos;re planning a romantic sunset dinner, a relaxed evening with friends, or a
                special family celebration, our calm atmosphere and panoramic views set the perfect scene.
                Watch the sun sink into the horizon as you savor each bite, accompanied by refreshing drinks
                and attentive service.
              </p>
            </div>

            {/* Desktop CTA (Hidden on mobile) */}
            <div className="pt-3 hidden lg:flex flex-row items-center gap-4">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-full bg-[#0B203B] hover:bg-[#C68B59] text-white uppercase text-xs tracking-[0.2em] font-bold px-8 py-4 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
              >
                Menu &rarr;
              </Link>
            </div>
          </div>

          {/* Right Arched Showcase: our chef rolling sushi */}
          <div className="lg:col-span-6 relative flex flex-col items-center justify-center mt-8 lg:mt-0">
            {/* Arched frame; the video is cropped to this 3:4 shape. The top radius is a
                true half circle (50% of the width = 37.5% of the 3:4 height), which keeps
                the rounded bottom corners (rounded-t-full would flatten them). */}
            <div className="relative w-full max-w-md aspect-[3/4] rounded-tl-[50%_37.5%] rounded-tr-[50%_37.5%] rounded-b-3xl overflow-hidden border-4 border-white shadow-2xl bg-[#0B203B]">
              <video
                ref={videoRef}
                className="absolute -inset-px w-[calc(100%+2px)] h-[calc(100%+2px)] max-w-none object-cover transition-transform duration-700 hover:scale-105"
                poster="/videos/sushi-craft-poster.webp"
                muted
                loop
                playsInline
                preload="none"
                disablePictureInPicture
                aria-label="Our sushi chef hand-rolling a salmon and avocado roll at Blue Fish"
              >
                <source src="/videos/sushi-craft.webm" type='video/webm; codecs="av01.0.05M.08"' />
                <source src="/videos/sushi-craft.mp4" type="video/mp4" />
              </video>
            </div>

            {/* Mobile CTA (Displayed under the image on mobile view) */}
            <div className="mt-8 lg:hidden flex justify-center w-full">
              <Link
                href="/menu"
                className="inline-flex items-center justify-center rounded-full bg-[#0B203B] hover:bg-[#C68B59] text-white uppercase text-xs tracking-[0.2em] font-bold px-8 py-4 transition-all duration-300 shadow-md hover:shadow-lg cursor-pointer"
              >
                Menu &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
