const background = document.querySelector("#paper-shader-background");
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

async function mountPaperShader() {
  if (!background) return;

  try {
    // This is a plain HTML site, so use Paper's framework-free shader package.
    // It avoids loading React and ReactDOM just to render one background.
    const {
      ShaderMount,
      meshGradientFragmentShader,
      getShaderColorFromString,
    } = await import("https://esm.sh/@paper-design/shaders@0.0.84");

    const colors = ["#eee8df", "#e7ece7", "#f2e7e1", "#eeeaf2"];

    const shader = new ShaderMount(
      background,
      meshGradientFragmentShader,
      {
        u_colors: colors.map(getShaderColorFromString),
        u_colorsCount: colors.length,
        u_distortion: 0.18,
        u_swirl: 0.04,
        u_grainMixer: 0,
        u_grainOverlay: 0,
      },
      undefined,
      motionPreference.matches ? 0 : 0.18,
      0,
      1,
      1440000,
    );

    motionPreference.addEventListener("change", () => {
      shader.setSpeed(motionPreference.matches ? 0 : 0.18);
    });
  } catch (error) {
    // Keep the CSS gradient visible if the CDN or WebGL is unavailable.
    console.warn("Paper shader unavailable; the static background remains active.", error);
  }
}

mountPaperShader();
