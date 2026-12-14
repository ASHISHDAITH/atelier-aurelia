"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { mobileNavGroups, mobileNavUtilityLinks } from "@/lib/site-config";
import { useSelection } from "@/components/selection/selection-provider";

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const selection = useSelection();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
      firstLinkRef.current?.focus();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <div className="mobile-navigation">
      <button
        aria-controls="mobile-menu"
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="mobile-menu-toggle"
        onClick={() => setIsOpen(true)}
        type="button"
      >
        <span className="menu-glyph" aria-hidden="true"><span /><span /></span>
        Menu
      </button>
      <dialog
        aria-labelledby="mobile-menu-title"
        className="mobile-menu-dialog"
        id="mobile-menu"
        onCancel={(event) => { event.preventDefault(); setIsOpen(false); }}
        onClose={() => setIsOpen(false)}
        ref={dialogRef}
      >
        <div className="mobile-dialog-topline">
          <span className="brand-wordmark" id="mobile-menu-title">
            ATELIER AURELIA<small>THE HOUSE OF LIGHT</small>
          </span>
          <button aria-label="Close navigation menu" className="mobile-menu-close" onClick={() => setIsOpen(false)} type="button">×</button>
        </div>
        <div aria-label="Quick destinations" className="mobile-nav-utility">
          {mobileNavUtilityLinks.map((link, index) => (
            <Link href={link.href} key={link.href} onClick={() => setIsOpen(false)} ref={index === 0 ? firstLinkRef : undefined}>
              {link.label}<span aria-hidden="true">→</span>
            </Link>
          ))}
          <button
            aria-label={`Open saved selection, ${selection.count} of 6 pieces`}
            className="mobile-selection-action"
            onClick={() => {
              const trigger = document.querySelector<HTMLElement>(".mobile-menu-toggle");
              setIsOpen(false);
              window.requestAnimationFrame(() => selection.openDrawer(trigger));
            }}
            type="button"
          >
            Selection <span aria-hidden="true">· {selection.count}/6</span>
          </button>
        </div>
        <nav aria-label="Mobile navigation" className="mobile-dialog-nav">
          {mobileNavGroups.map((group, groupIndex) => (
            <details className="mobile-nav-group" key={group.label} open={groupIndex === 0}>
              <summary>{group.label}<span aria-hidden="true"><i className="mobile-group-open">−</i><i className="mobile-group-closed">+</i></span></summary>
              <div>{group.links.map((link) => (
                <Link href={link.href} key={link.href} onClick={() => setIsOpen(false)}>
                  {link.label}<span aria-hidden="true">→</span>
                </Link>
              ))}</div>
            </details>
          ))}
        </nav>
      </dialog>
    </div>
  );
}
