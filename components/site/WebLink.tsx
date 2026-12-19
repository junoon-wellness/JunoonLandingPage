import { APP_URL } from '@/components/library/ClassBlock'
import { WEB_LINK_WORDS } from '@/lib/banner'

/**
 * Sat 19 Dec 2026 (Kush, HQ msg 11afd8b5: "my agents add web today; Arnav merges
 * when Android is public"): the web app's way in, for people on a computer. It
 * sits beside the two store buttons (Home's #get row) and carries the class
 * `sw-all`, so app/store-switch.css shows it to a computer (or a browser with
 * no script) and hides it from an iPhone, an iPad and an Android phone, which
 * keep their one store button. It opens APP_URL, the web app. No free-weeks
 * words: the web has no offer here.
 */
export default function WebLink() {
  return (
    <a href={APP_URL} className="web-link sw-all">
      {WEB_LINK_WORDS}
    </a>
  )
}
