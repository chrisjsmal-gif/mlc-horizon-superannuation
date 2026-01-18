"use client";

export default function PdfViewer({ src, title }: { src: string; title: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-black/10 px-4 py-3">
        <div className="text-sm font-bold text-black">{title}</div>
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className="rounded-lg bg-black px-3 py-1.5 text-xs font-bold text-white hover:bg-black/90"
        >
          Open in new tab
        </a>
      </div>
      <iframe title={title} src={src} className="h-[70vh] w-full" />
    </div>
  );
}
