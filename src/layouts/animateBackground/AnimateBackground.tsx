import { useMemo, type CSSProperties } from "react";
import "./AnimateBackground.css";

interface LightSegment {
  id: number;
  height: number;
  duration: number;
  delay: number;
  direction: "up" | "down";
}

interface Track {
  id: number;
  position: number;
  width: number;
  opacity: number;
  lights: LightSegment[];
}

interface AnimatedBackgroundProps {
  count?: number;
}

export const AnimatedBackground = ({ count = 42 }: AnimatedBackgroundProps) => {
  const tracks = useMemo<Track[]>(() => {
    return Array.from({ length: count }, (_, index) => {
      const position =
        2.5 + index * (95 / (count - 1)) + (Math.random() - 0.5) * 0.75;

      const hasLight = Math.random() > 0.34;

      const lightCount = hasLight ? (Math.random() > 0.78 ? 2 : 1) : 0;

      const lights: LightSegment[] = Array.from(
        { length: lightCount },
        (_, lightIndex) => {
          const duration = 5 + Math.random() * 9;

          return {
            id: lightIndex,
            height: 18 + Math.random() * 38,
            duration,
            delay: -Math.random() * 12,
            direction: Math.random() > 0.5 ? "up" : "down",
          };
        },
      );

      return {
        id: index,
        position,
        width: Math.random() > 0.83 ? 2 : 1,
        opacity: 0.055 + Math.random() * 0.035,
        lights,
      };
    });
  }, [count]);

  return (
    <div className="animated-background" aria-hidden="true">
      {tracks.map((track) => (
        <div
          key={track.id}
          className="animated-background__track"
          style={
            {
              left: `${track.position}%`,
              width: `${track.width}px`,
              "--track-opacity": track.opacity,
            } as CSSProperties
          }
        >
          {track.lights.map((light) => (
            <span
              key={light.id}
              className={`animated-background__light animated-background__light--${light.direction}`}
              style={
                {
                  height: `${light.height}px`,
                  animationDuration: `${light.duration}s`,
                  animationDelay: `${light.delay}s`,
                } as CSSProperties
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
};
