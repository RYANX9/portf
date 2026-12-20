"use client";

import type { CSSProperties } from "react";

/** The design's "View the certificate" button. It opens the PDF in a new tab. */
export default function OpenCertificate({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <button
      type="button"
      className={className}
      style={style}
      onClick={() =>
        window.open("/files/iser-certificate.pdf", "_blank", "noopener")
      }
    >
      View the certificate
    </button>
  );
}
