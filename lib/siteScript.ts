/**
 * LV5-090: the one tiny script that runs in <head> before the page paints, on
 * every page (app/layout.tsx). It does four jobs, each in a try block so a
 * blocked browser feature never stops the page:
 *
 *   1. DEVICE. Sets data-device="ios" | "android" | "other" on <html>. The
 *      store buttons, the banner's button and the free-weeks lines are all
 *      chosen by CSS from that one attribute (app/store-switch.css), so the
 *      pages stay static (built once, no server work per visitor) and nobody
 *      sees the wrong button flash, because this runs before the body is read.
 *      No script, or an unknown device, leaves the attribute off, and the
 *      page then shows BOTH stores, the safe reading.
 *      An iPad that says it is a Mac (iPadOS asks for desktop sites by
 *      default: "Macintosh" with a touch screen) counts as iOS.
 *   2. THE BANNER IS ON ONLY WHEN THIS SCRIPT SAYS SO. It sets
 *      data-banner="on" if the banner has not ended and this browser has not
 *      closed it, "closed" if it was closed, "ended" once it ended. The banner
 *      is hidden by CSS until it is "on", so:
 *       - with scripts off there is no banner at all (so no close button that
 *         does nothing, and no stale banner on a page built long ago);
 *       - there is no jump: the attribute is set before the first paint.
 *      THE END RULE, one rule used here and by the server (bannerEnded below):
 *      the banner ends at 10:00 UTC on the day AFTER the last day, which is
 *      the end of the last day in Hawaii, the latest clock in the United
 *      States. So it never vanishes before the last day is over anywhere in
 *      the US (New York sees it until 5 AM on the day after), and it hides
 *      itself on a page left open or built earlier: this script re-checks
 *      each hour and when the page is shown again.
 *   3. CLOSE MEMORY. A click on [data-banner-close] closes it and remembers
 *      that in this browser. Storage blocked (private modes, strict
 *      settings): the close still works for the page and for every page
 *      reached by a link inside the site (the layout, and so <html>, is
 *      kept), it is just not remembered after the tab is closed.
 *   4. THE FOUNDING OFFER. Sets data-founding="on" while the offer can still
 *      be joined and "over" after (foundingEndsAt, lib/landing-copy.ts), and
 *      re-checks each hour and when the page is shown again. The founding
 *      lines show ONLY when it says "on" (app/store-switch.css), so a page
 *      built earlier never promises an ended price, scripts on or off.
 *
 * Plain ES5 on purpose and no imports: tests/*.test.mjs run this exact text
 * in node:vm against pretend browsers.
 */
export const BANNER_CLOSED_KEY = 'junoon-android-banner-closed'

const HOUR_MS = 3600 * 1000

/** The moment the banner ends: 10:00 UTC the day after lastDay (year-month-day). */
export function bannerEndsAt(lastDay: string): number {
  const [y, m, d] = lastDay.split('-').map(Number)
  return Date.UTC(y, m - 1, d) + 24 * HOUR_MS + 10 * HOUR_MS
}

/** The server's side of the same rule (nowMs is Date.now()). */
export function bannerEnded(nowMs: number, lastDay: string): boolean {
  return nowMs >= bannerEndsAt(lastDay)
}

export function buildSiteScript(lastDay: string, foundingEndsAt: number): string {
  return `(function(){
var root=document.documentElement;
var FEND=${foundingEndsAt};
function founding(){
try{root.setAttribute('data-founding',Date.now()<FEND?'on':'over');}catch(e){}
}
try{
(function f(){
founding();
if(Date.now()<FEND){setTimeout(f,Math.min(FEND-Date.now()+1000,${HOUR_MS}));}
})();
document.addEventListener('visibilitychange',founding);
}catch(e){}
var END=${bannerEndsAt(lastDay)};
try{document.addEventListener('touchstart',function(){},{passive:true});}catch(e){}
var KEY=${JSON.stringify(BANNER_CLOSED_KEY)};
var closed=false;
try{
var ua=navigator.userAgent||'';
var device='other';
if(/iPhone|iPad|iPod/.test(ua)){device='ios';}
else if(/Android/.test(ua)){device='android';}
else if(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1){device='ios';}
root.setAttribute('data-device',device);
}catch(e){}
try{
if(window.localStorage.getItem(KEY)==='1'){closed=true;}
}catch(e){}
function check(){
try{
if(Date.now()>=END){root.setAttribute('data-banner','ended');return true;}
if(!closed){root.setAttribute('data-banner','on');}
}catch(e){}
return false;
}
try{
if(closed){root.setAttribute('data-banner','closed');}
else if(!check()){
(function tick(){
setTimeout(function(){if(!closed&&!check()){tick();}},Math.min(Math.max(END-Date.now(),0)+1000,${HOUR_MS}));
})();
document.addEventListener('visibilitychange',function(){if(!closed){check();}});
}
}catch(e){}
try{
document.addEventListener('click',function(ev){
var t=ev.target;
var b=t&&t.closest?t.closest('[data-banner-close]'):null;
if(!b){return;}
closed=true;
root.setAttribute('data-banner','closed');
try{window.localStorage.setItem(KEY,'1');}catch(e){}
});
}catch(e){}
})();`
}
