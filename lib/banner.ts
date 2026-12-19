/**
 * LV5-090: the banner's words, and who reads which of them. No imports, so
 * tests/*.test.mjs can load this file as it is.
 *
 * "Now on iPhone, Android and Web. First two weeks FREE." (the first sentence
 * okayed by Kush, HQ Sat 19 Dec 2026 11:47 AM, msg 65fe5361: "and Web"; the
 * second is Arnav's, HQ the same day, msg 3fa4e3dd.
 * A word change is one line, below.)
 * The second sentence is only true for an Android phone once Google Play's
 * free offer is set up (ANDROID_FREE_WEEKS_LIVE in lib/constants.ts). Until
 * then only iPhone and iPad visitors read it; the page carries the sentence
 * with the class below, and app/store-switch.css hides that class from every
 * visitor whose device is not iOS.
 */
export const BANNER_SENTENCE_ONE = 'Now on iPhone, Android and Web.'
export const BANNER_SENTENCE_TWO = 'First two weeks FREE.'

export type Device = 'ios' | 'android' | 'other'

/** The class on the second sentence: "iPhone and iPad only" while the offer is not live. */
export function secondSentenceClass(freeWeeksLive: boolean): string | undefined {
  return freeWeeksLive ? undefined : 'sw-ios-only'
}

/**
 * The class on EVERY OTHER visible free-weeks line (Home's "2 WEEKS FREE" and
 * the founding-members line, the Pricing card's first line). While the Android
 * offer is not live, an Android phone does not see them (the sheet hides this
 * class from it); an iPhone, an iPad and a computer do. A new free-weeks line
 * must carry this class: tests/banner.test.mjs fails on one that does not.
 */
export function freeLineClass(freeWeeksLive: boolean): string | undefined {
  return freeWeeksLive ? undefined : 'sw-not-android'
}

/**
 * While the Android offer is not live, a COMPUTER reads these words in place of
 * "First two weeks are free.", because it sees both store buttons and the plain
 * line would promise Android something it does not have (Kush, HQ Wed 16 Dec
 * 2026: "7 Computer line: Use our line"). components/site/FreeWeeksLine.tsx.
 */
export const COMPUTER_FREE_LINE = 'On iPhone and iPad: first two weeks are free.'

/** The whole line one visitor reads, given the switch and their device. */
export function bannerLine(freeWeeksLive: boolean, device: Device): string {
  const hidden = secondSentenceClass(freeWeeksLive) === 'sw-ios-only' && device !== 'ios'
  return hidden ? BANNER_SENTENCE_ONE : `${BANNER_SENTENCE_ONE} ${BANNER_SENTENCE_TWO}`
}

/**
 * The plain link a COMPUTER sees beside the two store buttons on Home (and only
 * a computer: components/site/WebLink.tsx). It opens the web app (APP_URL, in
 * components/library/ClassBlock.tsx). Draft words, for Kush's okay. It makes no
 * free-weeks promise.
 */
export const WEB_LINK_WORDS = 'Use it in your browser'
