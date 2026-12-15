/**
 * LV5-090: the one tiny script that runs in <head> before the page paints, on
 * every page (app/layout.tsx). It does three jobs, each in a try block so a
 * blocked browser feature never stops the page:
 *
 *   1. DEVICE. Sets data-device="ios" | "android" | "other" on <html>. The
 *      store buttons, the banner's button and its second sentence are all
 *      chosen by CSS from that one attribute (app/store-switch.css), so the
 *      pages stay static (built once, no server work per visitor) and nobody
 *      sees the wrong button flash, because this runs before the body is read.
 *      No script, or an unknown device, leaves the attribute off, and the
 *      page then shows BOTH stores, the safe reading.
 *      An iPad that says it is a Mac (iPadOS asks for desktop sites by
 *      default: "Macintosh" with a touch screen) counts as iOS.
 *   2. THE END DATE. After the banner's last day, sets data-banner="ended".
 *   3. CLOSE MEMORY. If this browser has closed the banner before, sets
 *      data-banner="closed"; a click on [data-banner-close] closes it and
 *      remembers. Storage blocked (private modes, strict settings): the close
 *      still works for the page and for every page reached by a link inside
 *      the site (the layout, and so <html>, is kept), it is just not
 *      remembered after the tab is closed.
 *
 * Plain ES5 on purpose and no imports: tests/*.test.mjs run this exact text
 * in node:vm against pretend browsers.
 */
export const BANNER_CLOSED_KEY = 'junoon-android-banner-closed'

/** The calendar day as year-month-day, in the machine's own time zone. */
export function ymd(d: Date): string {
  const two = (n: number) => (n < 10 ? '0' : '') + n
  return d.getFullYear() + '-' + two(d.getMonth() + 1) + '-' + two(d.getDate())
}

/** True from the day AFTER lastDay on (both year-month-day). */
export function bannerEnded(today: string, lastDay: string): boolean {
  return today > lastDay
}

export function buildSiteScript(lastDay: string): string {
  return `(function(){
var root=document.documentElement;
var LAST=${JSON.stringify(lastDay)};
var KEY=${JSON.stringify(BANNER_CLOSED_KEY)};
function two(n){return (n<10?'0':'')+n;}
try{
var ua=navigator.userAgent||'';
var device='other';
if(/iPhone|iPad|iPod/.test(ua)){device='ios';}
else if(/Android/.test(ua)){device='android';}
else if(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1){device='ios';}
root.setAttribute('data-device',device);
}catch(e){}
try{
var n=new Date();
var today=n.getFullYear()+'-'+two(n.getMonth()+1)+'-'+two(n.getDate());
if(today>LAST){root.setAttribute('data-banner','ended');}
}catch(e){}
try{
if(window.localStorage.getItem(KEY)==='1'){root.setAttribute('data-banner','closed');}
}catch(e){}
try{
document.addEventListener('click',function(ev){
var t=ev.target;
var b=t&&t.closest?t.closest('[data-banner-close]'):null;
if(!b){return;}
root.setAttribute('data-banner','closed');
try{window.localStorage.setItem(KEY,'1');}catch(e){}
});
}catch(e){}
})();`
}
