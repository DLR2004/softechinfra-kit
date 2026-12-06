// Softechinfra's Turn mark (from design-system/logo, locked geometry), drawn in the current text colour. It marks our
// product: the demo bar, the app's sidebar, the assistant. Never put it on a badge or tile, recolour it to anything but
// ink, white or the accent, or redraw it. A client's own logo goes in the app's `logo` slot as their file, not this.
export function TurnMark({ size = 18, className, title }: { size?: number; className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 64.22 100"
      height={size}
      width={(size * 64.22) / 100}
      fill="currentColor"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={className}
    >
      <path d="M64.22 43.119L64.22 2.84A2.752 2.752 0 0 0 61.292 0.094A45.872 45.872 0 0 0 18.442 42.944A2.752 2.752 0 0 0 21.189 45.872L61.468 45.872A2.752 2.752 0 0 0 64.22 43.119ZM-0 56.881L0 97.16A2.752 2.752 0 0 0 2.928 99.906A45.872 45.872 0 0 0 45.778 57.056A2.752 2.752 0 0 0 43.031 54.128L2.752 54.128A2.752 2.752 0 0 0 -0 56.881Z" />
    </svg>
  );
}
