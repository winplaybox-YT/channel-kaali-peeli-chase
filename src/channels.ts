/** Every channel this repo renders, keyed by the Remotion config id. */
import { MASTER_VIDEO } from "@winplaybox/video-core/core";
import { marathonDuration, trackVehicleDuration, type Marathon, type TrackVehicle } from "@winplaybox/style-neon-arcade";
import * as puzzle from "./channel";
import * as championship from "./championship";
import { MIN_MEAN_DB } from "./voice";
import { CALENDARS, type Calendar, type ChannelId } from "./schedule";

export interface Channel {
  id: ChannelId;
  composition: string;
  calendar: Calendar;
  width: number;
  height: number;
  shorts: boolean;
  /** Quietest mean volume a voice clip may have. Long videos have short, quiet lines around -35 dB. */
  minClipDb: number;
  /** Basename of the post's files in output/ and public/audio/. */
  tag: (n: number) => string;
  meta: (n: number) => puzzle.PostMeta;
  voice: (n: number) => { file: string; at: number; text: string }[];
  resolve: (n: number) => object;
  answer?: (n: number) => string;
  durationInFrames: (props: object) => number;
}

const pad = (n: number) => String(n).padStart(3, "0");

export const CHANNELS: Record<ChannelId, Channel> = {
  "kaali-peeli-chase": {
    id: "kaali-peeli-chase", composition: puzzle.CHANNEL.composition, calendar: CALENDARS["kaali-peeli-chase"],
    width: MASTER_VIDEO.width, height: MASTER_VIDEO.height, shorts: true, minClipDb: MIN_MEAN_DB, tag: (n) => `post-${pad(n)}`,
    meta: puzzle.meta, voice: puzzle.voice, resolve: puzzle.resolve, answer: puzzle.answer,
    durationInFrames: (props) => trackVehicleDuration(props as TrackVehicle),
  },
  "kpc-championship": {
    id: "kpc-championship", composition: championship.CHAMPIONSHIP.composition, calendar: CALENDARS["kpc-championship"],
    width: 1920, height: 1080, shorts: false, minClipDb: -45, tag: (n) => `championship-${pad(n)}`,
    meta: championship.meta, voice: championship.voice, resolve: championship.resolve,
    durationInFrames: (props) => marathonDuration(props as Marathon),
  },
};

export function channelById(id = "kaali-peeli-chase"): Channel {
  if (!Object.prototype.hasOwnProperty.call(CHANNELS, id)) throw new Error(`--channel ${id}: expected ${Object.keys(CHANNELS).join(" or ")}`);
  return CHANNELS[id as ChannelId];
}
