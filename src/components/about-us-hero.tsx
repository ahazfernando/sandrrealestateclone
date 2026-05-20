import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen } from "lucide-react";

import agent1 from "@/assets/agent-1.jpg";
import agentMain from "@/assets/agent-main.jpg";
import easy1 from "@/assets/easy-1.jpg";
import heroBackground from "@/home/Give_the_image_again_2K_202605182232.jpeg";
import { SiteHeaderBar } from "@/components/site-header-bar";

const clientAvatars = [agent1, agentMain, easy1];

export function AboutUsHero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden">
      <Image
        src={heroBackground}
        alt=""
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/5"
      />

      <div className="absolute inset-x-0 top-0 z-20 px-3 pt-4 sm:px-4 md:px-5">
        <SiteHeaderBar activeHref="/about" />
      </div>

      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end px-5 pb-10 sm:px-8 lg:px-12 lg:pb-14">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]">
            <span className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <span>Where life grows</span>
              <span className="inline-flex items-center gap-2.5">
                <span className="flex -space-x-2.5">
                  {clientAvatars.map((avatar, index) => (
                    <span
                      key={index}
                      className="relative h-9 w-9 overflow-hidden rounded-full border-2 border-white/90 sm:h-10 sm:w-10"
                    >
                      <Image src={avatar} alt="" fill className="object-cover" sizes="40px" />
                    </span>
                  ))}
                </span>
                <span className="text-xs font-normal text-white/90 sm:text-sm">
                  197k+ Satisfied Clients
                </span>
              </span>
            </span>
            <span className="mt-1 block">
              <span className="font-serif-display text-[1.05em] font-normal italic">
                in every detail.
              </span>{" "}
              Premium homes
            </span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-white/85 sm:text-[15px]">
            Suspendisse sed enim morbi egestas at nunc cras congue consectetur adipiscing elit
            pellentesque habitant morbi tristique senectus.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/#properties"
              className="inline-flex items-center rounded-full bg-white px-6 py-3 text-sm font-medium text-neutral-900 transition hover:bg-white/90"
            >
              Browse Listings
            </Link>
            <button
              type="button"
              aria-label="View property guide"
              className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-neutral-900 transition hover:bg-white/90"
            >
              <BookOpen className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 right-5 z-10 sm:right-8 lg:bottom-14 lg:right-12">
        <div className="flex items-center gap-2 rounded-full border border-white/40 bg-black/35 p-1.5 pl-1.5 backdrop-blur-md">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/10">
            <ArrowUpRight className="h-4 w-4 text-white" strokeWidth={2} />
          </span>
          <button
            type="button"
            className="rounded-full border border-white/60 px-4 py-2 text-xs font-medium text-white transition hover:bg-white/10 sm:text-sm"
          >
            Cover Feature
          </button>
        </div>
      </div>
    </section>
  );
}
