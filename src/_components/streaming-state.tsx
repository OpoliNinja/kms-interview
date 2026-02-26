import useDeepStreamDataMock from "../hooks/useDeepStreamDataMock";
import MetadataPanel from "./metadata-panel";
import ToggleButton from "./toggle-button";
import TrackingDisplay from "./tracking-display";

const StreamingState = () => {
  const { data, isRunning, toggle } = useDeepStreamDataMock();

  return (
    <section className="flex h-full w-full flex-col gap-4 p-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Streaming State</h1>
        <ToggleButton isRunning={isRunning} onToggle={toggle} />
      </div>

      <div className="grid flex-1 gap-4 md:grid-cols-[1fr_260px]">
        <TrackingDisplay data={data} />
        <MetadataPanel data={data} />
      </div>
    </section>
  );
};

export default StreamingState;
