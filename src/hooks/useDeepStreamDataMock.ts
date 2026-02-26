import { useCallback, useEffect, useRef, useState } from "react";

export type TrackedObject = {
  id: string;
  bboxX: number;
  bboxY: number;
};

export type DeepStreamData = {
  objectCount: number;
  trackingId: string;
  bboxX: number;
  bboxY: number;
  gpuTemp: number;
  pipelineFPS: number;
  objects: TrackedObject[];
};

type UseDeepStreamDataMockResult = {
  data: DeepStreamData;
  isRunning: boolean;
  start: () => void;
  stop: () => void;
  toggle: () => void;
};

const MIN_POS = 50;
const MAX_POS = 450;
const TICK_MS = 100;
const MAX_OBJECTS = 5;
const BOX_SIZE = 56;

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

type InternalTrackedObject = {
  id: string;
  bboxX: number;
  bboxY: number;
  velocityX: number;
  velocityY: number;
};

const randomVelocity = (): number => {
  const options = [-8, -6, -4, 4, 6, 8];
  return options[Math.floor(Math.random() * options.length)];
};

const createObject = (index: number): InternalTrackedObject => ({
  id: `OBJ-${index + 1}`,
  bboxX: clamp(
    Math.round(MIN_POS + Math.random() * (MAX_POS - MIN_POS - BOX_SIZE)),
    MIN_POS,
    MAX_POS
  ),
  bboxY: clamp(
    Math.round(MIN_POS + Math.random() * (MAX_POS - MIN_POS - BOX_SIZE)),
    MIN_POS,
    MAX_POS
  ),
  velocityX: randomVelocity(),
  velocityY: randomVelocity(),
});

const isInternalTrackedObject = (
  value: unknown
): value is InternalTrackedObject => {
  if (!value || typeof value !== "object") {
    return false;
  }

  const candidate = value as Partial<InternalTrackedObject>;
  return (
    typeof candidate.id === "string" &&
    typeof candidate.bboxX === "number" &&
    typeof candidate.bboxY === "number" &&
    typeof candidate.velocityX === "number" &&
    typeof candidate.velocityY === "number"
  );
};

const useDeepStreamDataMock = (): UseDeepStreamDataMockResult => {
  const initialObject = createObject(0);
  const objectsRef = useRef<InternalTrackedObject[]>([initialObject]);

  const ensureObjectsRef = (): InternalTrackedObject[] => {
    const rawValue = objectsRef.current as unknown;

    if (!Array.isArray(rawValue)) {
      const fallback = [createObject(0)];
      objectsRef.current = fallback;
      return fallback;
    }

    const normalized = rawValue.filter(isInternalTrackedObject);
    if (normalized.length !== rawValue.length) {
      objectsRef.current = normalized;
    }

    return objectsRef.current;
  };

  const [data, setData] = useState<DeepStreamData>({
    objectCount: 1,
    trackingId: "TRACK-A1",
    bboxX: initialObject.bboxX,
    bboxY: initialObject.bboxY,
    gpuTemp: 65.5,
    pipelineFPS: 120.5,
    objects: [
      {
        id: initialObject.id,
        bboxX: initialObject.bboxX,
        bboxY: initialObject.bboxY,
      },
    ],
  });
  const [isRunning, setIsRunning] = useState(true);

  const start = useCallback(() => setIsRunning(true), []);
  const stop = useCallback(() => setIsRunning(false), []);
  const toggle = useCallback(() => setIsRunning((prev) => !prev), []);

  useEffect(() => {
    if (!isRunning) {
      return;
    }

    const id = window.setInterval(() => {
      setData((prev) => {
        const requestedCount = Math.floor(Math.random() * (MAX_OBJECTS + 1));
        const currentObjects = ensureObjectsRef();

        if (requestedCount > currentObjects.length) {
          for (let i = currentObjects.length; i < requestedCount; i += 1) {
            currentObjects.push(createObject(i));
          }
        } else if (requestedCount < currentObjects.length) {
          currentObjects.splice(requestedCount);
        }

        const nextObjects = currentObjects.map((obj) => {
          let nextX = obj.bboxX + obj.velocityX;
          let nextY = obj.bboxY + obj.velocityY;

          if (nextX >= MAX_POS || nextX <= MIN_POS) {
            obj.velocityX *= -1;
            nextX = clamp(nextX, MIN_POS, MAX_POS);
          }

          if (nextY >= MAX_POS || nextY <= MIN_POS) {
            obj.velocityY *= -1;
            nextY = clamp(nextY, MIN_POS, MAX_POS);
          }

          obj.bboxX = nextX;
          obj.bboxY = nextY;

          return {
            id: obj.id,
            bboxX: nextX,
            bboxY: nextY,
          };
        });

        const mainObject = nextObjects[0];

        return {
          objectCount: nextObjects.length,
          trackingId: prev.trackingId,
          bboxX: mainObject ? mainObject.bboxX : MIN_POS,
          bboxY: mainObject ? mainObject.bboxY : MIN_POS,
          gpuTemp: Number((65 + Math.random() * 3).toFixed(1)),
          pipelineFPS: 120.5,
          objects: nextObjects,
        };
      });
    }, TICK_MS);

    return () => {
      window.clearInterval(id);
    };
  }, [isRunning]);

  return {
    data,
    isRunning,
    start,
    stop,
    toggle,
  };
};

export default useDeepStreamDataMock;
