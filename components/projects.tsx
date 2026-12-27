import Image from "next/image";
import Link from "next/link";

import { config } from "@/constants";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Projects() {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h1 className="text-muted-foreground flex items-center gap-1.5 font-mono text-xs tracking-tighter">
          Things I’ve built and contributed to!
        </h1>
        <h2 className="font-doto text-2xl font-bold">Projects</h2>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {config.projects.map((project) =>
          project.links ? (
            <div
              key={project.name}
              className="flex flex-col rounded border border-dashed p-2.5 sm:col-span-2"
            >
              <Link
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative aspect-16/10 overflow-hidden rounded-sm"
              >
                <Image
                  src={project.image}
                  alt={project.alt}
                  fill
                  sizes="(min-width: 700px) 650px, 100vw"
                  className="object-cover"
                />
              </Link>
              <div className="mt-2.5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                <div className="flex flex-col gap-1">
                  <span className="text-sm">{project.name}</span>
                  <span className="text-muted-foreground font-mono text-xs tracking-tight">
                    {project.description}
                  </span>
                </div>
                <div className="flex shrink-0 gap-2">
                  {project.links.map((link) => (
                    <Button key={link.href} asChild variant="outline" size="sm">
                      <Link
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {link.label}
                        <ArrowUpRight />
                      </Link>
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <Link
              key={project.name}
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="group hover:bg-accent relative flex cursor-pointer flex-col rounded border border-dashed p-2.5 transition-colors duration-200 ease-in-out">
                <div className="z-10 h-44 min-h-44 overflow-hidden rounded-sm">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={400}
                    height={200}
                    className="h-full object-cover object-top"
                  />
                </div>
                <div className="mt-2 flex flex-col gap-1">
                  <span className="text-sm">{project.name}</span>
                  <span className="text-muted-foreground line-clamp-2 font-mono text-xs tracking-tight">
                    {project.description}
                  </span>
                </div>
              </div>
            </Link>
          ),
        )}
      </div>
    </div>
  );
}
