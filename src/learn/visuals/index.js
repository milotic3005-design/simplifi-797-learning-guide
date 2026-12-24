import { Suite, Iso, Pec } from "./room";
import { Wash, Sequence, Garb, Cuff } from "./garb";
import { FirstAir, Syringe, VialPressure, Coring } from "./technique";
import { FirstAirVideo } from "./video";
import { BudPath, Shortest, Records, Label } from "./records";
import { Plates, Media, Sampling, Loop } from "./testing";
import { Layers, Cstd, Ddcd, Spill } from "./hazard";

// ids used by `visuals` in content.js
export const VISUALS = {
  suite: Suite, iso: Iso, pec: Pec,
  wash: Wash, sequence: Sequence, garb: Garb, cuff: Cuff,
  firstairvideo: FirstAirVideo, firstair: FirstAir, syringe: Syringe, vial: VialPressure, coring: Coring,
  budpath: BudPath, shortest: Shortest, records: Records, label: Label,
  plates: Plates, media: Media, sampling: Sampling, loop: Loop,
  layers: Layers, cstd: Cstd, ddcd: Ddcd, spill: Spill,
};
