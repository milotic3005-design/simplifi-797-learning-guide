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

// Shown in reference lesson 7-2, Sterilization by Filtration.
export function FilterMissesVideo() {
  return (
    <Figure
      title="Watch: what a filter misses (95 seconds, with sound and captions)"
      caption="This video covers bacteria and endotoxin, not viruses. Filter integrity testing and BUD limits still apply, and so does sterility testing where required. Study aid: follow the current USP <797> and your SOPs."
    >
      <video
        className="lv-video"
        controls
        playsInline
        preload="none"
        onClick={startOnClick}
        width="1280"
        height="720"
        poster="/video/what-a-filter-misses.webp"
        aria-label="Video: a sterilizing filter holds back bacteria, one known exception gets through, and endotoxin passes into the filtered liquid"
      >
        <source src="/video/what-a-filter-misses.mp4" type="video/mp4" />
        <track kind="captions" src="/video/what-a-filter-misses.vtt" srcLang="en" label="English" default />
      </video>
    </Figure>
  );
}

// Shown in reference lesson 8-2, Containment Primary and Secondary Engineering Controls.
export function RoomPressureVideo() {
  return (
    <Figure
      title="Watch: two rooms, opposite air (108 seconds, with sound and captions)"
      caption="Pressure is one layer. The cabinet, PPE and technique still matter. Containment segregated compounding areas (C-SCAs) need the same negative pressure. Some hazardous drugs may follow an assessment of risk, but not NIOSH Table 1 antineoplastics or pure drug ingredients. Study aid: follow the current USP <797> and <800> and your SOPs."
    >
      <video
        className="lv-video"
        controls
        playsInline
        preload="none"
        onClick={startOnClick}
        width="1280"
        height="720"
        poster="/video/two-rooms-opposite-air.webp"
        aria-label="Video: air flows out of a nonhazardous sterile buffer room, and flows into a hazardous drug buffer room from its anteroom"
      >
        <source src="/video/two-rooms-opposite-air.mp4" type="video/mp4" />
        <track kind="captions" src="/video/two-rooms-opposite-air.vtt" srcLang="en" label="English" default />
      </video>
    </Figure>
  );
}

// Shown in reference lesson 6-1, Aseptic Technique and Conduct for Sterile Compounding.
export function StopperCoringVideo() {
  return (
    <Figure
      title="Watch: how a needle cores a vial (141 seconds, with sound and captions)"
      caption="This video covers needles, not other transfer devices. Studies disagree on the entry angle and on when to straighten the needle. If you see or suspect a core, don't use the drug. Study aid: follow the product label, the current USP <797> and your SOPs."
    >
      <video
        className="lv-video"
        controls
        playsInline
        preload="none"
        onClick={startOnClick}
        width="1280"
        height="720"
        poster="/video/how-a-needle-cores-a-vial.webp"
        aria-label="Video: the back edge of a needle's opening scoops rubber out of a vial stopper, the piece reaches the vial and the syringe, and everything it touched is rejected"
      >
        <source src="/video/how-a-needle-cores-a-vial.mp4" type="video/mp4" />
        <track kind="captions" src="/video/how-a-needle-cores-a-vial.vtt" srcLang="en" label="English" default />
      </video>
    </Figure>
  );
}
