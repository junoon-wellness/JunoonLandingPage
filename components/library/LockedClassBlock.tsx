import Image from "next/image";
import LockIcon from "@/components/library/LockIcon";
import { LOCKED_LABEL } from "@/components/library/ClassCard";
import {
  teacherHeadshot,
  videoMinutes,
  type LibraryVideo,
} from "@/lib/videos";
import { APP_STORE_URL } from "@/lib/constants";

/** Draft words for Arjav to approve (JV4-871). */
export const LOCKED_LINE = "This class is in the Junoon app";
export const LOCKED_BUTTON = "Get the app";

/**
 * A locked class's own page (JV4-871, option A, Arnav, Mon 7 Dec 2026: "A
 * approved"). The open page's shape, with no player: in the player's spot, the
 * class's still, blurred and dimmed, with a lock, the line, "Members only" and
 * a Get the app button. Then the title, the teacher row and the description,
 * exactly as an open class shows them.
 *
 * Nothing here can play: a locked row holds no playback id and no file path
 * (see `locked` in lib/videos.ts), and this block never reads one.
 *
 * The button goes to the App Store listing, the same link as the header's
 * button and the preview end card's "full class" link (APP_STORE_URL).
 */
export default function LockedClassBlock({ video: v }: { video: LibraryVideo }) {
  const minutes = videoMinutes(v.duration_seconds);
  const photo = teacherHeadshot(v.instructor);
  return (
    <article className="lb-class">
      <div className="lb-class-player lb-locked-still">
        <Image
          src={v.thumbnail_url}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 960px"
          className="lb-locked-still-img"
        />
        <div className="lb-locked-panel">
          <LockIcon className="lb-locked-ico" strokeWidth={1.2} />
          <p className="lb-locked-line">{LOCKED_LINE}</p>
          <p className="lb-locked-sub">{LOCKED_LABEL}</p>
          <a href={APP_STORE_URL} className="v2-btn lb-locked-btn">
            {LOCKED_BUTTON}
          </a>
        </div>
      </div>
      <h3 className="lb-class-title">{v.title}</h3>
      <div className="lb-class-teacher">
        {photo && (
          <Image
            src={photo}
            alt=""
            width={44}
            height={44}
            className="lb-class-photo"
          />
        )}
        <div className="lb-class-meta">
          <span>
            {v.instructor} • {v.category}
          </span>
          <span>
            {minutes} min{v.level ? ` • ${v.level}` : ""}
          </span>
        </div>
      </div>
      {v.description && <p className="lb-class-desc">{v.description}</p>}
    </article>
  );
}
