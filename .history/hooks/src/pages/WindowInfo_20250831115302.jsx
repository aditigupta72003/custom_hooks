import { useWindowSize } from "../hooks/useWindowSize";

export default function WindowInfo() {
  const { width, height } = useWindowSize();

  return (
    <div>
      <h2>📏 Window Info</h2>
      <p>Width: {width}px, Height: {height}px</p>
      <p>{width < 768 ? "📱 Mobile View" : "💻 Desktop View"}</p>
    </div>
  );
}
