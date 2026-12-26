"use client";

import dynamic from "next/dynamic";
import React, { useEffect } from "react";
import { BusinessData } from "../../lib/templates/types";
import { getTemplateById } from "../../lib/templates/registry";

const LoadingFallback = () => (
  <div className="flex min-h-[70vh] w-full items-center justify-center bg-zinc-950 text-zinc-400">
    <div className="flex items-center gap-3 text-sm">
      <span className="h-4 w-4 animate-spin rounded-full border-2 border-zinc-600 border-t-white" />
      Rendering template...
    </div>
  </div>
);

const TEMPLATE_COMPONENTS: Record<
  string,
  React.ComponentType<{ data: BusinessData; path?: string }>
> = {
  // 1. SaaS
  "saas-obsidian-kinetic": dynamic(() => import("./saas/ObsidianKinetic"), { loading: LoadingFallback }),
  "saas-ivory-editorial": dynamic(() => import("./saas/IvoryEditorial"), { loading: LoadingFallback }),
  "saas-terminal-grid": dynamic(() => import("./saas/TerminalGrid"), { loading: LoadingFallback }),

  // 2. Restaurant
  "restaurant-noir-tasting": dynamic(() => import("./restaurant/NoirTasting"), { loading: LoadingFallback }),
  "restaurant-matcha-clay": dynamic(() => import("./restaurant/MatchaClay"), { loading: LoadingFallback }),
  "restaurant-neon-izakaya": dynamic(() => import("./restaurant/NeonIzakaya"), { loading: LoadingFallback }),

  // 3. Agency
  "agency-swiss-brutalist": dynamic(() => import("./agency/SwissBrutalist"), { loading: LoadingFallback }),
  "agency-velvet-motion": dynamic(() => import("./agency/VelvetMotion"), { loading: LoadingFallback }),
  "agency-gallery-minimal": dynamic(() => import("./agency/GalleryMinimal"), { loading: LoadingFallback }),

  // 4. Real Estate
  "realestate-marble-bronze": dynamic(() => import("./real-estate/MarbleBronze"), { loading: LoadingFallback }),
  "realestate-arch-monograph": dynamic(() => import("./real-estate/ArchMonograph"), { loading: LoadingFallback }),
  "realestate-skyline-estates": dynamic(() => import("./real-estate/SkylineEstates"), { loading: LoadingFallback }),

  // 5. Healthcare
  "healthcare-serene-clinical": dynamic(() => import("./healthcare/SereneClinical"), { loading: LoadingFallback }),
  "healthcare-lumiere-medspa": dynamic(() => import("./healthcare/LumiereMedSpa"), { loading: LoadingFallback }),
  "healthcare-precision-dental": dynamic(() => import("./healthcare/PrecisionDental"), { loading: LoadingFallback }),

  // 6. Fitness
  "fitness-kinetic-iron": dynamic(() => import("./fitness/KineticIron"), { loading: LoadingFallback }),
  "fitness-solstice-studio": dynamic(() => import("./fitness/SolsticeStudio"), { loading: LoadingFallback }),
  "fitness-cryo-lab": dynamic(() => import("./fitness/CryoLab"), { loading: LoadingFallback }),

  // 7. E-Commerce
  "ecommerce-atelier-flagship": dynamic(() => import("./ecommerce/AtelierFlagship"), { loading: LoadingFallback }),
  "ecommerce-hardware-launch": dynamic(() => import("./ecommerce/HardwareLaunch"), { loading: LoadingFallback }),
  "ecommerce-botanical-craft": dynamic(() => import("./ecommerce/BotanicalCraft"), { loading: LoadingFallback }),

  // 8. Consulting
  "consulting-sovereign-advisory": dynamic(() => import("./consulting/SovereignAdvisory"), { loading: LoadingFallback }),
  "consulting-ledger-precision": dynamic(() => import("./consulting/LedgerPrecision"), { loading: LoadingFallback }),
  "consulting-monolith-legal": dynamic(() => import("./consulting/MonolithLegal"), { loading: LoadingFallback }),

  // 9. Education
  "education-cohort-academy": dynamic(() => import("./education/CohortAcademy"), { loading: LoadingFallback }),
  "education-executive-mentor": dynamic(() => import("./education/ExecutiveMentor"), { loading: LoadingFallback }),
  "education-maker-workshop": dynamic(() => import("./education/MakerWorkshop"), { loading: LoadingFallback }),

  // 10. Hospitality
  "hospitality-sanctuary-resort": dynamic(() => import("./hospitality/SanctuaryResort"), { loading: LoadingFallback }),
  "hospitality-horizon-summit": dynamic(() => import("./hospitality/HorizonSummit"), { loading: LoadingFallback }),
  "hospitality-nomad-expeditions": dynamic(() => import("./hospitality/NomadExpeditions"), { loading: LoadingFallback }),
};

export default function TemplateRenderer({
  templateId,
  data,
  path,
}: {
  templateId: string;
  data: BusinessData;
  /** Page to show, e.g. "/menu". Defaults to the home page. */
  path?: string;
}) {
  const meta = getTemplateById(templateId);

  useEffect(() => {
    if (!meta?.fonts.googleFontsUrl) return;
    const linkId = `font-${meta.id}`;
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href = meta.fonts.googleFontsUrl;
      document.head.appendChild(link);
    }
  }, [meta]);

  const Component = TEMPLATE_COMPONENTS[templateId];
  if (!Component) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-zinc-950 text-zinc-400">
        Template not found: {templateId}
      </div>
    );
  }

  return <Component data={data} path={path} />;
}
