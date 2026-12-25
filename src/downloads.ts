import { EMBEDDED_DOWNLOADS } from "./embedded-downloads";

// Set to false if you want to hide the "Download files" button on your public site.
export const SHOW_GITHUB_DOWNLOADS = true;

export type DownloadItem = {
  id: string;
  fileName: string;
  title: string;
  description: string;
  badge?: string;
  primary?: boolean;
  icon: "bundle" | "html" | "code" | "circle" | "square";
  sizeLabel: string;
  mime: string;
  publicPath: string | null;
};

export const DOWNLOAD_ITEMS: DownloadItem[] = [
  {
    id: "bundle",
    fileName: "pranav-github-bundle.zip",
    title: "Everything for GitHub (all-in-one bundle)",
    description:
      "Both ready-to-upload GitHub Pages files and the complete React source project, plus both portrait images and a step-by-step guide.",
    badge: "Recommended · Contains both packages",
    primary: true,
    icon: "bundle",
    sizeLabel: "",
    mime: "application/zip",
    publicPath: null,
  },
  {
    id: "standalone",
    fileName: "index.html",
    title: "Ready-to-upload GitHub Pages file",
    description:
      "A single self-contained index.html with styling, scripts and your portrait built in. Upload straight to a GitHub repository — no coding or terminal needed.",
    badge: "Easiest",
    icon: "html",
    sizeLabel: "",
    mime: "text/html;charset=utf-8",
    publicPath: "./",
  },
  {
    id: "source",
    fileName: "pranav-website-source.zip",
    title: "Full website source code",
    description:
      "Complete React + Vite + TypeScript + Tailwind project with .gitignore, GitHub Actions auto-deploy workflow for Pages and both portrait images.",
    badge: "Editable project",
    icon: "code",
    sizeLabel: "",
    mime: "application/zip",
    publicPath: null,
  },
  {
    id: "img-circle",
    fileName: "pranav-avatar-circle.jpg",
    title: "Circular portrait (as supplied)",
    description:
      "960 × 960 JPG — your exact circular grey-blazer portrait on the dark background.",
    icon: "circle",
    sizeLabel: "",
    mime: "image/jpeg",
    publicPath: null,
  },
  {
    id: "img-square",
    fileName: "pranav-portrait.jpg",
    title: "Clean square portrait",
    description:
      "1000 × 1000 JPG — the sharp, unframed square portrait photo.",
    icon: "square",
    sizeLabel: "",
    mime: "image/jpeg",
    publicPath: null,
  },
];

function base64ToBlob(base64: string, mime: string): Blob {
  const clean = base64.includes(",") ? base64.split(",")[1] : base64;
  const binary = atob(clean);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mime });
}

export function hasDownload(item: DownloadItem): boolean {
  return Boolean(EMBEDDED_DOWNLOADS[item.id] || item.publicPath);
}

export function downloadSizeLabel(item: DownloadItem): string {
  const b64 = EMBEDDED_DOWNLOADS[item.id];
  if (b64) {
    const bytes = Math.floor((b64.length * 3) / 4);
    return bytes >= 1024 * 1024
      ? `${(bytes / (1024 * 1024)).toFixed(1)} MB`
      : `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return item.sizeLabel || "Ready";
}

export function triggerDownload(item: DownloadItem): boolean {
  const b64 = EMBEDDED_DOWNLOADS[item.id];
  if (b64) {
    const blob = base64ToBlob(b64, item.mime);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = item.fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    return true;
  }
  if (item.publicPath) {
    const link = document.createElement("a");
    link.href = item.publicPath;
    link.download = item.fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    return true;
  }
  return false;
}
