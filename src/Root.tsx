import "./style.css";
import { Composition } from "remotion";
import { ZeraOSLaunch } from "./ZeraOSLaunch";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ZeraOSLaunch"
        component={ZeraOSLaunch}
        durationInFrames={2280}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
