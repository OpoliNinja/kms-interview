- Data Simulation Hook (useDeepStreamDataMock): Create a custom hook that simulates receiving data from a backend WebSocket stream.
  This hook must use useEffect and setInterval (or requestAnimationFrame) to generate and update a piece of state every 100 milliseconds.

The simulated data object must contain:
objectCount: A random integer between 0 and 5.
trackingId: A stable ID (e.g., "TRACK-A1").
bboxX, bboxY: A constantly changing, simulated X/Y coordinate (e.g., bouncing between 50px and 450px).
gpuTemp: A simulated temperature (e.g., 65.5°C).
pipelineFPS: A stable simulated FPS (e.g., 120.5).
- Tracking Display: Render a container (simulating the camera feed) and, inside it, a visible bounding box (div) whose top and left CSS properties are dynamically set by the bboxX and bboxY values from the streaming state.
- Metadata Panel: Display the gpuTemp and pipelineFPS in a separate, clearly labeled panel.
- Stop/Start Control: Implement a simple Start/Stop button that controls the data simulation interval (i.e., pausing and resuming the stream updates).
