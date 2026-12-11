export const PAGE_NAMES: ReadonlyMap<string, string> = new Map([
  ["/", "Home"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/services/marine-boiler", "Marine Boiler Solutions"],
  ["/services/land-boiler", "Land Boiler Solutions"],
  ["/services/bioenergy", "Bioenergy Solutions"],
  ["/services/solar-energy", "Solar Energy Solutions"],
  ["/services/spare-parts", "Spare Parts"],
  ["/careers", "Careers"],
  ["/contact", "Contact"],
  ["/manufacturing", "Manufacturing"],
  ["/case-study", "Case Studies"],
  ["/updates", "Updates"],
]);

const legacyPaths = new Map([
  ["/index.html", "/"],
  ["/contact-us", "/contact"],
  ["/contactus.html", "/contact"],
  ["/marineservices.html", "/services/marine-boiler"],
]);

export const SITE_URL = "https://www.mercuryenergysolutions.com";

export function canonicalPageRedirect(request: Request): Response | undefined {
  if (request.method !== "GET" && request.method !== "HEAD") return;

  const url = new URL(request.url);
  const path = url.pathname.toLowerCase().replace(/\/+$/, "") || "/";
  const withoutExtension = path.endsWith(".html") ? path.slice(0, -5) : path;
  const canonicalPath = legacyPaths.get(path) ?? withoutExtension;

  if (!PAGE_NAMES.has(canonicalPath)) return;

  // TLS can terminate at Nginx while the upstream connection to Nitro uses HTTP.
  const effectiveProtocol =
    request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase() ||
    url.protocol.replace(":", "");
  const effectiveHost =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim().toLowerCase()
      .replace(/:\d+$/, "") || url.hostname.toLowerCase();

  const isPublicAlias =
    effectiveHost === "mercuryenergysolutions.com" ||
    (effectiveHost === "www.mercuryenergysolutions.com" && effectiveProtocol === "http");
  if (url.pathname === canonicalPath && !isPublicAlias) return;

  return Response.redirect(new URL(canonicalPath + url.search, SITE_URL), 301);
}
