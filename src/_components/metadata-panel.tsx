import type { DeepStreamData } from "../hooks/useDeepStreamDataMock";

type MetadataPanelProps = {
  data: DeepStreamData;
};

const MetadataPanel = ({ data }: MetadataPanelProps) => {
  return (
    <aside className="rounded border border-slate-300 bg-white p-4">
      <h2 className="mb-3 text-sm font-semibold tracking-wide uppercase">
        Metadata Panel
      </h2>
      <p className="text-sm">
        <span className="font-medium">GPU Temp:</span> {data.gpuTemp} deg C
      </p>
      <p className="text-sm">
        <span className="font-medium">Pipeline FPS:</span> {data.pipelineFPS}
      </p>
      <p className="text-sm">
        <span className="font-medium">Tracking ID:</span> {data.trackingId}
      </p>
      <p className="text-sm">
        <span className="font-medium">Object Count:</span> {data.objectCount}
      </p>
    </aside>
  );
};

export default MetadataPanel;
