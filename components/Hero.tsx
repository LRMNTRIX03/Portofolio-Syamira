"use client";

import Image from "next/image";
import { Profile } from "@/types/portfolio";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import { IconType } from "react-icons";

export function Hero({ profile }: { profile: Profile }) {
  const handleViewProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };
  
  const mappingIcon : Record<string, IconType> = {
    "Instagram": FaInstagram,
    "Linkedin": FaLinkedin
  }

  return (
    <section
      id="hero"
      className="relative grid min-h-screen grid-cols-1 items-stretch lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]"
    >
      <div className="relative order-2 aspect-[4/5] lg:order-1 lg:aspect-auto">
        <Image
          src={profile.portrait.src}
          alt={profile.portrait.alt}
          fill
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/20 via-transparent to-transparent" />
      </div>

      <div className="order-1 flex flex-col justify-center gap-8 px-6 py-20 sm:px-12 lg:order-2 lg:px-16">

        <h1 className="font-display text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
          {profile.name}
        </h1>
        <p className="text-xs font-bold tracking-[0.3em] text-stone">{profile.title.toUpperCase()}</p>

        <p className="font-bold  text-black leading-[1.05] sm:text-xl">
          {profile.tagline}
        </p>

        <p className="max-w-sm text-sm leading-relaxed text-black text-justify sm:text-base">
          {profile.bio}
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-4">
          <a
            href={profile.cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center border border-ink px-7 text-sm tracking-[0.15em] text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            LIHAT CV
          </a>
          <button
            type="button"
            onClick={handleViewProjects}
            className="inline-flex h-12 items-center justify-center gap-2 bg-ink px-7 text-sm tracking-[0.15em] text-paper transition-colors hover:bg-graphite"
          >
            LIHAT PROJECT
            <span aria-hidden="true" className="translate-y-px">
              ↓
            </span>
          </button>
        </div>
    <div className="flex items-center gap-4 pt-2">
  {profile.tag_box.map((item, index) => {
    const Icon = mappingIcon[item.Icon];

    return (
      <a
        key={index}
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.name}
        className="flex h-12 w-12 items-center justify-center rounded-full border border-transparent transition-all duration-200 hover:border-gray-300 hover:bg-gray-100 hover:scale-105"
      >
        <Icon size={48} />
      </a>
    );
  })}
</div>

        <p className="pt-6 text-xs tracking-[0.2em] text-stone">
          {profile.location} · {profile.email}
        </p>
      </div>
    </section>
  );
}
