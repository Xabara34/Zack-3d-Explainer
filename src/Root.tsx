import { Composition, staticFile } from "remotion";
import { Scene, myCompSchema } from "./Scene";
import { getMediaMetadata } from "./helpers/get-media-metadata";
import { FreestylePreview } from "./infographic/FreestylePreview";
import { SandwichLine, SANDWICH_FRAMES } from "./sandwich/SandwichLine";
import { MoneySystems, SYSTEMS_FRAMES } from "./systems/MoneySystems";
import { TheWell, WELL_FRAMES } from "./redpack/TheWell";
import { YourMove, MOVE_FRAMES } from "./redpack/YourMove";
import { TimeFlies, TIME_FRAMES } from "./redpack/TimeFlies";
import { MemoryReboot, REBOOT_FRAMES } from "./redpack/MemoryReboot";
import { OnePercent, ONE_FRAMES } from "./redpack/OnePercent";
import { YourWord, WORD_FRAMES } from "./redpack/YourWord";
import { ZoomOut, ZOOM_FRAMES } from "./redpack/ZoomOut";

// Welcome to the Remotion Three Starter Kit!
// Two compositions have been created, showing how to use
// the `ThreeCanvas` component and the `useVideoTexture` hook.

// You can play around with the example or delete everything inside the canvas.

// Remotion Docs:
// https://remotion.dev/docs

// @remotion/three Docs:
// https://remotion.dev/docs/three

// React Three Fiber Docs:
// https://docs.pmnd.rs/react-three-fiber/getting-started/introduction

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Scene"
        component={Scene}
        fps={30}
        durationInFrames={300}
        width={1280}
        height={720}
        schema={myCompSchema}
        defaultProps={{
          deviceType: "phone",
          phoneColor: "rgb(110, 152, 191)" as const,
          baseScale: 1,
          mediaMetadata: null,
          videoSrc: null,
        }}
        calculateMetadata={async ({ props }) => {
          const videoSrc =
            props.deviceType === "phone"
              ? staticFile("phone.mp4")
              : staticFile("tablet.mp4");

          const mediaMetadata = await getMediaMetadata(videoSrc);

          return {
            props: {
              ...props,
              mediaMetadata,
              videoSrc,
            },
          };
        }}
      />
      <Composition
        id="FreestylePreview"
        component={FreestylePreview}
        fps={30}
        durationInFrames={750}
        width={1920}
        height={1080}
      />
      <Composition
        id="SandwichLine"
        component={SandwichLine}
        fps={30}
        durationInFrames={SANDWICH_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="MoneySystems"
        component={MoneySystems}
        fps={30}
        durationInFrames={SYSTEMS_FRAMES}
        width={1920}
        height={1080}
      />
      <Composition
        id="TheWell"
        component={TheWell}
        fps={30}
        durationInFrames={WELL_FRAMES}
        width={1920}
        height={1080}
      />
      <Composition
        id="ZoomOut"
        component={ZoomOut}
        fps={30}
        durationInFrames={ZOOM_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="YourWord"
        component={YourWord}
        fps={30}
        durationInFrames={WORD_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="OnePercent"
        component={OnePercent}
        fps={30}
        durationInFrames={ONE_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="MemoryReboot"
        component={MemoryReboot}
        fps={30}
        durationInFrames={REBOOT_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="TimeFlies"
        component={TimeFlies}
        fps={30}
        durationInFrames={TIME_FRAMES}
        width={1080}
        height={1920}
      />
      <Composition
        id="YourMove"
        component={YourMove}
        fps={30}
        durationInFrames={MOVE_FRAMES}
        width={1080}
        height={1920}
      />
    </>
  );
};
