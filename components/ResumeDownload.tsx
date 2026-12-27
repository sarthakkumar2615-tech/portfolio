"use client";

import { useEffect, useState, type MouseEvent } from "react";

export function ResumeDownload({ href }: { href: string }) {
  const [status, setStatus] = useState<"idle" | "downloading" | "downloaded" | "error">("idle");

  useEffect(() => {
    if (status !== "downloaded") return;
    const timeout = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function handleDownload(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    setStatus("downloading");

    try {
      const response = await fetch(href);
      if (!response.ok || !response.headers.get("content-type")?.includes("application/pdf")) {
        throw new Error("Résumé PDF request failed");
      }

      const file = await response.blob();
      if (file.size === 0) throw new Error("Résumé PDF is empty");

      const objectUrl = URL.createObjectURL(file);
      const downloadLink = document.createElement("a");
      downloadLink.href = objectUrl;
      downloadLink.download = href.split("/").pop() || "resume.pdf";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 10_000);
      setStatus("downloaded");
    } catch {
      setStatus("error");
    }
  }

  return (
    <a
      href={href}
      className="btn mt-8"
      download
      aria-busy={status === "downloading"}
      onClick={handleDownload}
    >
      <span aria-live="polite">
        {status === "downloading" && "Downloading…"}
        {status === "downloaded" && "Downloaded"}
        {status === "error" && "Download failed — click to retry"}
        {status === "idle" && "Download résumé (PDF)"}
      </span>
    </a>
  );
}
