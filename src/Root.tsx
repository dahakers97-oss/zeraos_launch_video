import React from "react";
import {Composition} from "remotion";
import {ZeraOSLaunch} from "./ZeraOSLaunch";

export const RemotionRoot: React.FC = () => (
  <Composition
    id="ZeraOSLaunch"
    component={ZeraOSLaunch}
    durationInFrames={3600}
    fps={60}
    width={1920}
    height={1080}
  />
);