interface WhatsAppIconProps {
  className?: string
}

/** Ícone do WhatsApp — path reaproveitado do sprite original da Select Vida. */
export default function WhatsAppIcon({ className = 'w-5 h-5' }: WhatsAppIconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        opacity="0.16"
        d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.58 1.38 5.06L2 22l5.06-1.32A9.94 9.94 0 0 0 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2Z"
      />
      <path d="M16.5 13.4c-.3-.15-1.65-.8-1.9-.9-.25-.1-.45-.15-.6.15-.18.3-.7.9-.85 1.05-.15.15-.3.18-.55.06-1.5-.7-2.5-1.65-3.35-2.95-.13-.2.02-.35.16-.5.13-.13.3-.34.45-.5.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.5-.08-.13-.7-1.7-.95-2.3-.25-.6-.5-.5-.7-.5h-.6c-.2 0-.5.08-.7.4-.2.3-.78 1-.78 2.35 0 1.4 1 2.75 1.15 2.95.15.2 2 3.1 5.05 4.2 2.5.9 3 .77 3.55.7.55-.08 1.65-.7 1.9-1.35.25-.65.25-1.2.18-1.35-.08-.13-.27-.2-.55-.35Z" />
    </svg>
  )
}
