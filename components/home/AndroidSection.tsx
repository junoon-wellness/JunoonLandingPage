import Image from 'next/image'
import GooglePlayBadge from '@/components/site/GooglePlayBadge'

/**
 * LV5-090: THE ANDROID SECTION (Kush's pick, look A, Tue 15 Dec 2026): one wide
 * card right under the first screen of the Home page, with the Google Play
 * button and two Android screens. On a phone it stacks and shows one screen.
 * Everyone sees it, Google's button included (an iPhone visitor too: this card
 * is news, so its button is not switched by device like the store buttons are).
 *
 * THE TWO PICTURES ARE REAL CAPTURES from Kush's phone, Google Play build, Sat 19 Dec 2026
 * (Home and the class player; status bar trimmed). Before: code-drawn stand-ins (android/v1, 048335d8c). To swap them for real captures
 * of the approved build, replace these two files with the same file names,
 * 822 x 1782 PNG, dark, a phone's full screen, no frame, no status bar. No code
 * changes:
 *   public/landing/android-screen-home.png   (the Home screen, the day's plan)
 *   public/landing/android-screen-plan.png   (the class player; file name kept)
 *
 * Words for Arjav's okay: heading and one line, below. Styles: app/store-switch.css.
 */
export const ANDROID_SECTION = {
  heading: 'Junoon, now on Android',
  body: 'Your Acharya, a plan for each day, breathwork and the class library, on your Android phone.',
}

export default function AndroidSection() {
  return (
    <section className="as" id="android" aria-labelledby="android-heading">
      <div className="swrap">
      <div className="as-card">
        <div className="as-text">
          <h2 id="android-heading">{ANDROID_SECTION.heading}</h2>
          <p>{ANDROID_SECTION.body}</p>
          <GooglePlayBadge height={52} always />
        </div>
        <div className="as-screens">
          <Image
            src="/landing/android-screen-home.png"
            alt="The Junoon Android app's Home screen: today's plan, morning to evening"
            width={822}
            height={1782}
            sizes="(max-width: 760px) 200px, 236px"
          />
          <Image
            src="/landing/android-screen-plan.png"
            alt="The Junoon Android app's class player: the class video, the parts still to come, and your Acharya's voice"
            width={822}
            height={1782}
            sizes="236px"
          />
        </div>
      </div>
      </div>
    </section>
  )
}
