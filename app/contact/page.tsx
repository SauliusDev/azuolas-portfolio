"use client";
import { Github, Linkedin, Mail } from "lucide-react";
import Link from "next/link";
import { Navigation } from "../components/nav";
import { Card } from "../components/card";

const socials = [
  {
    icon: <Mail size={20} />,
    href: "mailto:azuolasbalbieris@gmail.com",
    label: "Email",
    handle: "azuolasbalbieris@gmail.com",
  },
  {
    icon: <Github size={20} />,
    href: "https://github.com/SauliusDev",
    label: "GitHub",
    handle: "SauliusDev",
  },
  {
    icon: <Linkedin size={20} />,
    href: "https://www.linkedin.com/in/azuolas-saulius/",
    label: "LinkedIn",
    handle: "azuolas-saulius",
  },
];

export default function ContactPage() {
  return (
    <div className="wave-bg min-h-screen">
      <Navigation />
      <div className="container mx-auto flex min-h-screen items-center justify-center px-4">
        <div className="mx-auto mt-32 grid w-full grid-cols-1 gap-8 sm:mt-0 sm:grid-cols-3 lg:gap-16">
          {socials.map((s) => (
            <Card key={s.href}>
              <Link href={s.href} target="_blank" className="group relative flex flex-col items-center gap-4 p-4 py-16 duration-700 md:gap-8 md:p-12 lg:pb-36">
                <span className="absolute h-2/3 w-px bg-gradient-to-b from-sky-300/60 via-sky-500/30 to-transparent" aria-hidden="true" />
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-sky-300/25 bg-sky-950/60 text-sm text-sky-100 duration-500 group-hover:border-sky-200 group-hover:bg-sky-900">
                  {s.icon}
                </span>
                <div className="z-10 flex flex-col items-center text-center">
                  <span className="break-all font-display text-lg font-medium text-sky-50 duration-150 group-hover:text-white xl:text-2xl">
                    {s.handle}
                  </span>
                  <span className="mt-4 text-sm text-sky-100/55 duration-500 group-hover:text-sky-100/80">
                    {s.label}
                  </span>
                </div>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
