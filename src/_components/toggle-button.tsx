type ToggleButtonProps = {
  isRunning: boolean;
  onToggle: () => void;
};

const ToggleButton = ({ isRunning, onToggle }: ToggleButtonProps) => {
  return (
    <button
      className="rounded bg-black px-3 py-2 text-sm text-white"
      onClick={onToggle}
      type="button"
    >
      {isRunning ? "Stop" : "Start"}
    </button>
  );
};

export default ToggleButton;
