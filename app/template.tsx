/**
 * Wraps every page so what sits under the menu fades in on arrival and on each
 * move between pages (Kush, Fri 13 Nov 2026: "polished transitions"; the menu
 * itself keeps still since the landing sweep of 22 Dec, A3). A template, unlike the
 * layout, mounts fresh on every navigation, which is what restarts the fade.
 * The fade is CSS only (`.pg-in`, app/theme.css) and is off with reduced
 * motion.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="pg-in">{children}</div>
}
