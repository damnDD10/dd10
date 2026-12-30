const background = document.querySelector("#paper-shader-background");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

async function mountPaperShader() {
  try {
    const [{ default: React }, { createRoot }, { MeshGradient }] = await Promise.all([
      import("react"),
      import("react-dom/client"),
      import("@paper-design/shaders-react"),
    ]);

    const root = createRoot(background);
    const renderShader = () => {
      root.render(
        React.createElement(MeshGradient, {
          colors: ["#eee8df", "#e7ece7", "#f2e7e1", "#eeeaf2"],
          distortion: 0.18,
          swirl: 0.04,
          speed: motionPreference.matches ? 0 : 0.08,
          grainMixer: 0,
          grainOverlay: 0,
          minPixelRatio: 1,
          maxPixelCount: 1440000,
          style: { width: "100%", height: "100%" },
        }),
      );
    };

    renderShader();
    motionPreference.addEventListener("change", renderShader);
  } catch (error) {
    console.warn("Paper shader unavailable; the static background remains active.", error);
  }
}

if (background) {
  mountPaperShader();
}
