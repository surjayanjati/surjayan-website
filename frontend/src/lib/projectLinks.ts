import { LinkItem, ProjectLinkKind } from "@/types/portfolio";

export const PROJECT_LINK_KIND_OPTIONS: Array<{
  value: ProjectLinkKind;
  label: string;
}> = [
  { value: "playstore", label: "Play Store" },
  { value: "appstore", label: "App Store" },
  { value: "web", label: "Web" }
];

const PROJECT_LINK_LABELS: Record<ProjectLinkKind, string> = {
  playstore: "Play Store",
  appstore: "App Store",
  web: "Web"
};

export function getProjectLinkLabel(kind: ProjectLinkKind): string {
  return PROJECT_LINK_LABELS[kind];
}

export function inferProjectLinkKind(
  link: Pick<LinkItem, "kind" | "label" | "href">
): ProjectLinkKind {
  if (link.kind && link.kind in PROJECT_LINK_LABELS) {
    return link.kind;
  }

  const label = (link.label ?? "").trim().toLowerCase();
  const href = (link.href ?? "").trim().toLowerCase();

  if (
    label.includes("play store") ||
    label.includes("playstore") ||
    href.includes("play.google.com")
  ) {
    return "playstore";
  }

  if (
    label.includes("app store") ||
    label.includes("appstore") ||
    href.includes("apps.apple.com")
  ) {
    return "appstore";
  }

  return "web";
}

export function normalizeProjectLink(link: LinkItem): LinkItem {
  const kind = inferProjectLinkKind(link);
  const href = (link.href ?? "").trim();

  return {
    ...link,
    href,
    kind,
    label: getProjectLinkLabel(kind),
    value: (link.value ?? "").trim() || href
  };
}
