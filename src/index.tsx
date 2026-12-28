import React from "react";
import { Composition, registerRoot } from "remotion";
import { MASTER_VIDEO } from "@winplaybox/video-core/core";
import {
  championshipForEpisode, MarathonComposition, marathonDuration, TRACK_VEHICLE_DEMO, TrackVehicleComposition, trackVehicleDuration,
  TrackVehicleSchema, type Marathon, type TrackVehicle,
} from "@winplaybox/style-neon-arcade";

const Root: React.FC = () => (
  <>
  <Composition
    id="KaaliPeeliChase"
    component={TrackVehicleComposition}
    schema={TrackVehicleSchema}
    width={MASTER_VIDEO.width}
    height={MASTER_VIDEO.height}
    fps={MASTER_VIDEO.fps}
    durationInFrames={trackVehicleDuration(TRACK_VEHICLE_DEMO)}
    defaultProps={TRACK_VEHICLE_DEMO}
    calculateMetadata={({ props }) => ({ durationInFrames: trackVehicleDuration(props as TrackVehicle) })}
  />
  <Composition
    id="KpcChampionship"
    component={MarathonComposition as unknown as React.FC<Record<string, unknown>>}
    width={1920}
    height={1080}
    fps={MASTER_VIDEO.fps}
    durationInFrames={marathonDuration(championshipForEpisode(1))}
    defaultProps={championshipForEpisode(1) as unknown as Record<string, unknown>}
    calculateMetadata={({ props }) => ({ durationInFrames: marathonDuration(props as unknown as Marathon) })}
  />
  </>
);
registerRoot(Root);
