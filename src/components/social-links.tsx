import { site } from "@/lib/site";
import { BrandIcon, type BrandName } from "./icons";

const labels: Record<keyof typeof site.socials, string> = {
  facebook: "Facebook",
  linkedin: "LinkedIn",
  instagram: "Instagram",
  tiktok: "TikTok",
  snapchat: "Snapchat",
};

export function SocialLinks({ className = "", size = 18 }: { className?: string; size?: number }) {
  const entries = (Object.keys(site.socials) as (keyof typeof site.socials)[]).filter((k) => site.socials[k]);
  if (!entries.length) return null;
  return (
    <ul className={`flex items-center gap-1 ${className}`}>
      {entries.map((k) => (
        <li key={k}>
          <a
            href={site.socials[k]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`VENTIMETAUX sur ${labels[k]}`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg transition hover:bg-white/10 hover:text-white"
          >
            <BrandIcon name={k as BrandName} size={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Pages de recherche utilisées tant que l'URL du compte n'est pas renseignée dans site.ts. */
const fallbacks: Record<keyof typeof site.socials, string> = {
  facebook: "https://www.facebook.com/search/top?q=VENTIMETAUX",
  linkedin: "https://www.linkedin.com/search/results/all/?keywords=VENTIMETAUX",
  instagram: "https://www.instagram.com/explore/search/keyword/?q=ventimetaux",
  tiktok: "https://www.tiktok.com/search?q=ventimetaux",
  snapchat: "https://www.snapchat.com/",
};

const tileColors: Record<keyof typeof site.socials, string> = {
  facebook: "bg-[#1877f2] text-white",
  linkedin: "bg-[#0a66c2] text-white",
  instagram: "bg-[linear-gradient(45deg,#f9a825,#e1306c_45%,#833ab4)] text-white",
  tiktok: "bg-black text-white",
  snapchat: "bg-[#fffc00] text-black",
};

/** Pastilles colorées des réseaux sociaux (barre supérieure), toujours affichées. */
export function SocialTiles({ size = 16 }: { size?: number }) {
  const keys = Object.keys(site.socials) as (keyof typeof site.socials)[];
  return (
    <ul className="flex items-center gap-1.5">
      {keys.map((k) => (
        <li key={k}>
          <a
            href={site.socials[k] || fallbacks[k]}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`VENTIMETAUX sur ${labels[k]}`}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-md shadow-sm ring-1 ring-white/30 transition hover:-translate-y-0.5 hover:shadow-md ${tileColors[k]}`}
          >
            <BrandIcon name={k as BrandName} size={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}
