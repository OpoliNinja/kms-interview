type TrackingObject = {
  id: string;
  bboxX: number;
  bboxY: number;
};

type TrackingDisplayProps = {
  data: {
    objectCount: number;
    bboxX: number;
    bboxY: number;
    objects?: TrackingObject[];
  };
};

const TrackingDisplay = ({ data }: TrackingDisplayProps) => {
  const objects = Array.isArray(data.objects) ? data.objects : [];
  const boxes =
    objects.length > 0
      ? objects
      : data.objectCount > 0
        ? [{ id: "OBJ-1", bboxX: data.bboxX, bboxY: data.bboxY }]
        : [];

  return (
    <div className="relative min-h-105 overflow-hidden rounded border-2 border-slate-300 bg-slate-100">
      {data.objectCount === 0 ? (
        <p className="p-4 text-sm text-slate-600">No objects detected</p>
      ) : null}

      {boxes.map((object) => (
        <div
          key={object.id}
          aria-label="tracking-bounding-box"
          className="absolute h-14 w-20 border-2 border-red-500"
          style={{
            left: `${object.bboxX}px`,
            top: `${object.bboxY}px`,
          }}
        />
      ))}
    </div>
  );
};

export default TrackingDisplay;
