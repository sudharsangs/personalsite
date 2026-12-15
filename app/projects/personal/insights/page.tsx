import React from "react";
import { Metadata } from "next";
import Image from "next/image";
import {
  Layers,
  Link as LinkIcon,
  FileText,
  Lightbulb,
  LineChart,
  Target,
} from "lucide-react";
import ProjectPageLayout, {
  FeatureList,
  ProjectImageGallery,
  ProjectSection,
} from "@/components/modules/project-page-layout";

export const metadata: Metadata = {
  title: "Insights | Sudharsan GS",
  description:
    "An independent publication of interactive maps, trackers and research that connects India's growth announcements to the land, roads and estates they depend on.",
};

const technologies = [
  { name: "Svelte", icon: "/skills/svelte.png" },
  { name: "TypeScript", icon: "/skills/typescript.svg" },
  { name: "TailwindCSS", icon: "/skills/tailwind.svg" },
  { name: "Python", icon: "/skills/python.svg" },
  { name: "NodeJS", icon: "/skills/nodejs.svg" },
];

const features = [
  "Interactive Leaflet maps of industrial estates, growth corridors, airports and land records across Tamil Nadu, Karnataka, Andhra Pradesh, Telangana and Kerala.",
  "Every map point carries a status and a source, and approximate locations are labelled as approximate instead of being presented as exact.",
  "Map data published as GeoJSON alongside each map, with filters, permalinks and image export for sharing.",
  "A tracker that follows Tamil Nadu MoUs from signing to production, built from government filings.",
  "Research and essays written in Markdown and Svelte, covering land compensation, guideline-value gaps, office occupancy and civic infrastructure.",
  "Scraper and extraction tooling for sources such as TNGIS, TNREGINET and KARERA, plus a Python pipeline that compares asking prices with official land values.",
  "SEO foundations including trailing-slash canonicals, sitemap, RSS and structured data on every page.",
];

const challenges = [
  {
    title: "Evidence over assertion",
    description:
      "Announcements are easy to repeat and hard to verify. Each point, row and figure needed to name the document it came from, and say so plainly when a source was silent.",
  },
  {
    title: "Messy government data",
    description:
      "Gazettes, PDFs, WFS layers and portals with captchas had to be turned into clean, reproducible datasets without publishing personal details such as party names.",
  },
  {
    title: "Maps that stay fast",
    description:
      "Large GeoJSON layers and many markers had to stay usable on a phone, so the map pages are map-first with a compact legend chip and filter sheet.",
  },
];

const results = [
  "Published 13 interactive maps covering industrial estates, corridors, airports and land records across five southern states.",
  "Turned scattered government documents into sourced, filterable and downloadable datasets.",
  "Produced research on airport land compensation and the gap between asking prices and registered values in Hosur and Bagalur.",
  "Built a reusable content and map system that makes adding a new region a data task, not a redesign.",
];

const screenshots = [
  {
    url: "/projects/personal/insights/tamil-nadu-industrial-estates.jpg",
    alt: "Tamil Nadu industrial estates map",
    caption: "Tamil Nadu industrial estates, factories and derived hubs.",
  },
  {
    url: "/projects/personal/insights/bengaluru-chennai-growth-region.jpg",
    alt: "Bengaluru-Chennai growth region map",
    caption: "Bengaluru–Chennai growth region across three states.",
  },
  {
    url: "/projects/personal/insights/parandur-airport.jpg",
    alt: "Parandur airport map",
    caption: "Parandur airport with notified land parcels.",
  },
];

export default function InsightsPage() {
  return (
    <ProjectPageLayout
      title="Insights"
      description="An independent publication that connects India's growth announcements to the roads, estates, airports and land they depend on, through sourced maps, trackers and research."
      type="personal"
      date="2026"
      liveUrl="https://insights.sudharsangs.in"
    >
      <div className="relative w-full h-[280px] md:h-[380px] mb-12 rounded-2xl overflow-hidden border border-primary/20">
        <Image
          src="/projects/personal/insights/cover.jpg"
          alt="Insights Hosur development map"
          fill
          className="object-cover object-center"
        />
      </div>

      <ProjectSection title="Tech Stack" icon={<Layers className="w-5 h-5" />}>
        <div className="flex flex-wrap gap-3">
          {technologies.map((tech) => (
            <div
              key={tech.name}
              className="inline-flex items-center bg-card/80 shadow-sm rounded-full px-4 py-2 text-sm border border-primary/20"
            >
              <Image
                src={tech.icon}
                alt={tech.name}
                width={16}
                height={16}
                className="mr-2"
              />
              <span className="text-muted-foreground">{tech.name}</span>
            </div>
          ))}
        </div>
      </ProjectSection>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <ProjectSection
          title="The Problem"
          icon={<Lightbulb className="w-5 h-5" />}
          iconBg="bg-primary/10"
          iconColor="text-primary"
          iconBorder="border-primary/20"
          className="mb-6 md:mb-0"
        >
          <p className="text-muted-foreground">
            Corridors, airports and industrial parks are announced loudly, but
            the land records, gazettes and filings behind them sit in separate
            portals and PDFs. It is hard to see what is actually built, what is
            only notified and what was paid.
          </p>
        </ProjectSection>

        <ProjectSection
          title="The Solution"
          icon={<Target className="w-5 h-5" />}
          iconBg="bg-primary/10"
          iconColor="text-primary"
          iconBorder="border-primary/20"
          className="mb-0"
        >
          <p className="text-muted-foreground">
            I built Insights as a publication where every claim traces to a
            document: maps with sourced points, trackers that follow commitments
            over time, and research built from official filings.
          </p>
        </ProjectSection>
      </div>

      <ProjectSection
        title="What I Built"
        icon={<LinkIcon className="w-5 h-5" />}
      >
        <FeatureList
          items={features}
          iconBg="bg-primary/10"
          iconColor="text-primary"
        />
      </ProjectSection>

      <ProjectSection
        title="Key Challenges"
        icon={<FileText className="w-5 h-5" />}
        iconBg="bg-primary/10"
        iconColor="text-primary"
        iconBorder="border-primary/20"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {challenges.map((challenge) => (
            <div
              key={challenge.title}
              className="bg-primary/5 border border-primary/20 rounded-xl p-6"
            >
              <h3 className="text-lg font-semibold mb-2 text-primary">
                {challenge.title}
              </h3>
              <p className="text-muted-foreground">{challenge.description}</p>
            </div>
          ))}
        </div>
      </ProjectSection>

      <ProjectSection
        title="Selected Maps"
        icon={<Layers className="w-5 h-5" />}
      >
        <ProjectImageGallery images={screenshots} columns={2} />
      </ProjectSection>

      <ProjectSection
        title="Results & Impact"
        icon={<LineChart className="w-5 h-5" />}
        iconBg="bg-primary/10"
        iconColor="text-primary"
        iconBorder="border-primary/20"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {results.map((result) => (
            <div
              key={result}
              className="bg-primary/5 border border-primary/20 rounded-lg p-4"
            >
              <p className="text-muted-foreground">{result}</p>
            </div>
          ))}
        </div>
      </ProjectSection>
    </ProjectPageLayout>
  );
}
