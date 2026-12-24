import { Figure } from "./kit";

// Files live in public/video. preload="none" keeps the lesson quick: the video downloads only after Play.
// Until it has loaded, Chrome ignores a click on the picture itself, so startOnClick handles the first one.
const startOnClick = (e) => { if (e.currentTarget.readyState === 0) e.currentTarget.play().catch(() => {}); };

export function FirstAirVideo() {
  return (
    <Figure
      title="Watch: clean air in the hood (74 seconds, with sound and captions)"
      caption="This video covers airflow only. Garbing, disinfecting and never touching critical sites still apply. Study aid: follow the current USP <797> and your SOPs."
    >
      <video
        className="lv-video"
        controls
        playsInline
        preload="none"
        onClick={startOnClick}
        width="1280"
        height="720"
        poster="/video/clean-air-in-the-hood.webp"
        aria-label="Video: a hand blocks the clean air flowing to a vial, then the scene rewinds to show a clear path"
      >
        <source src="/video/clean-air-in-the-hood.mp4" type="video/mp4" />
        <track kind="captions" src="/video/clean-air-in-the-hood.vtt" srcLang="en" label="English" default />
      </video>
    </Figure>
  );
}
