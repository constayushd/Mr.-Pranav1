import { useEffect, useState } from "react";
import {
  Check,
  Download,
  FileArchive,
  FileCode2,
  Files,
  Image as ImageIcon,
  User,
  X,
} from "lucide-react";
import {
  DOWNLOAD_ITEMS,
  downloadSizeLabel,
  hasDownload,
  triggerDownload,
} from "../downloads";
import type { DownloadItem } from "../downloads";

const ICONS = {
  bundle: Files,
  html: FileCode2,
  code: FileArchive,
  circle: User,
  square: ImageIcon,
};

function Github({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.09 3.29 9.4 7.86 10.92.58.11.79-.25.79-.56 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.75 2.69 1.25 3.35.95.1-.74.4-1.25.72-1.53-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.18a10.9 10.9 0 0 1 5.74 0c2.19-1.49 3.15-1.18 3.15-1.18.62 1.59.23 2.76.11 3.05.73.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.77 1.05.77 2.12 0 1.53-.01 2.76-.01 3.14 0 .3.2.67.8.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function DownloadModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [doneIds, setDoneIds] = useState<string[]>([]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const items = DOWNLOAD_ITEMS.filter(hasDownload);
  const otherItems = items.filter((item) => !item.primary);

  const handleDownload = (item: DownloadItem) => {
    const ok = triggerDownload(item);
    if (ok) {
      setDoneIds((ids) => (ids.includes(item.id) ? ids : [...ids, item.id]));
      window.setTimeout(
        () => setDoneIds((ids) => ids.filter((id) => id !== item.id)),
        3000,
      );
    }
  };

  return (
    <div
      className="download-modal__backdrop"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        className="download-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="download-modal-title"
      >
        <div className="download-modal__top">
          <div className="download-modal__label">
            <Github size={17} />
            <span>Download files for GitHub</span>
          </div>
          <button
            type="button"
            className="download-modal__close"
            onClick={onClose}
            aria-label="Close download window"
          >
            <X size={21} />
          </button>
        </div>

        <div className="download-modal__intro">
          <h2 id="download-modal-title">
            Ready to put on <em>GitHub.</em>
          </h2>
          <p>
            Download <strong>both packages together</strong> in one bundle, or grab each file
            separately below. Nothing requires an account here — your files save straight to your
            device.
          </p>
        </div>

        <div className="download-modal__body">
          {items.map((item) => {
            const Icon = ICONS[item.icon];
            const isDone = doneIds.includes(item.id);
            return (
              <div
                key={item.id}
                className={`dl-card ${item.primary ? "dl-card--primary" : ""}`}
              >
                <div className="dl-card__icon">
                  <Icon size={item.primary ? 24 : 21} strokeWidth={1.6} />
                </div>
                <div className="dl-card__text">
                  <div className="dl-card__title-row">
                    <h3>{item.title}</h3>
                    {item.badge && <span className="dl-card__badge">{item.badge}</span>}
                  </div>
                  <code className="dl-card__filename">{item.fileName}</code>
                  <p>{item.description}</p>
                  <span className="dl-card__size">{downloadSizeLabel(item)}</span>
                </div>
                <button
                  type="button"
                  className={`dl-card__button ${isDone ? "dl-card__button--done" : ""}`}
                  onClick={() => handleDownload(item)}
                >
                  {isDone ? <Check size={16} /> : <Download size={16} />}
                  {isDone ? "Downloaded" : "Download"}
                </button>
              </div>
            );
          })}
          {otherItems.length === 0 && (
            <p className="dl-empty">
              Use the source project on GitHub to view the full README deployment guide.
            </p>
          )}

          <div className="github-guide">
            <h3>
              <Github size={19} /> How to upload to GitHub (free GitHub Pages hosting)
            </h3>

            <div className="github-guide__option">
              <span className="github-guide__tag">Method 1 · No coding · Browser only</span>
              <ol>
                <li>
                  On <strong>github.com</strong>, click <strong>New repository</strong>. Name it{" "}
                  <code>your-username.github.io</code> (or any name you like) and set it to{" "}
                  <strong>Public</strong>.
                </li>
                <li>
                  Click <strong>uploading an existing file</strong> (or <strong>Add file → Upload files</strong>).
                  Drop the downloaded <code>index.html</code> into the box and click{" "}
                  <strong>Commit changes</strong>. (If you want both portrait JPGs visible in the repo
                  too, drag them into the same upload — the site already has the image built in.)
                </li>
                <li>
                  Go to <strong>Settings → Pages</strong>. Under <strong>Build and deployment</strong>,
                  choose <strong>Deploy from a branch</strong>, branch <code>main</code> /{" "}
                  <code>/(root)</code>, and click <strong>Save</strong>.
                </li>
                <li>
                  Wait 1–2 minutes. Your live site appears at{" "}
                  <code>https://your-username.github.io/</code> (or{" "}
                  <code>/repository-name/</code>).
                </li>
              </ol>
            </div>

            <div className="github-guide__option">
              <span className="github-guide__tag">Method 2 · Full editable source project</span>
              <ol>
                <li>
                  Download <code>pranav-website-source.zip</code> (included inside the all-in-one bundle)
                  and unzip it.
                </li>
                <li>
                  Upload all files (including <code>.github</code> and <code>public</code> folders) to a
                  GitHub repository — or run <code>git init</code>, <code>git add .</code>,{" "}
                  <code>git commit -m "Initial commit"</code> and <code>git push</code>.
                </li>
                <li>
                  In your repo go to <strong>Settings → Pages</strong> and set Source to{" "}
                  <strong>GitHub Actions</strong>. The included <code>deploy.yml</code> workflow builds
                  and publishes your site automatically.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
