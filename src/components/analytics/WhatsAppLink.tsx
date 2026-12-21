"use client";

import { track } from "@vercel/analytics";
import { forwardRef, type ComponentPropsWithoutRef } from "react";

type WhatsAppLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href"> & {
  href: string;
  source: string;
  service?: string;
};

export const WhatsAppLink = forwardRef<HTMLAnchorElement, WhatsAppLinkProps>(function WhatsAppLink(
  { href, source, service = "institutional", onClick, ...props },
  ref,
) {
  return (
    <a
      {...props}
      href={href}
      ref={ref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) {
          track("whatsapp_click", { source, service });
        }
      }}
    />
  );
});
