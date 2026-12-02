export const particleNameVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aEnergy;
  attribute float aSeed;
  attribute float aOpacity;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReveal;
  uniform float uScrollFade;

  varying float vEnergy;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    vEnergy = aEnergy;
    vSeed = aSeed;

    vec3 pos = position;

    // Gentle Z-axis breathing shimmer once revealed
    float shimmer = sin(uTime * 1.45 + aSeed * 18.0) * 0.035;
    pos.z += shimmer * uReveal;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthScale = clamp(14.5 / max(1.8, -mvPosition.z), 0.75, 2.8);
    float energyBoost = 1.0 + aEnergy * 0.65;
    gl_PointSize = clamp(aSize * uPixelRatio * depthScale * energyBoost, 1.8, 12.5);

    float twinkle = 0.85 + 0.15 * sin(uTime * 2.1 + aSeed * 31.4);
    vAlpha = aOpacity * uReveal * uScrollFade * twinkle;
  }
`;

export const particleNameFragmentShader = /* glsl */ `
  varying float vEnergy;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Fine pinpoint core + delicate metallic halo for crisp letterform definition
    float halo = smoothstep(0.5, 0.1, dist);
    float core = smoothstep(0.2, 0.0, dist);

    vec3 forestSage = vec3(0.24, 0.48, 0.36);
    vec3 mutedPine = vec3(0.62, 0.75, 0.68);
    vec3 crimson = vec3(0.639, 0.11, 0.106);
    vec3 pureWhite = vec3(0.96, 0.96, 0.94);

    vec3 triad = mix(mutedPine, crimson, smoothstep(0.32, 0.84, vSeed));
    vec3 baseColor = mix(triad, pureWhite, 0.38 + smoothstep(0.62, 0.98, vSeed) * 0.46);
    vec3 color = mix(baseColor, mix(pureWhite, crimson, 0.28), clamp(core * 0.72 + vEnergy * 0.95, 0.0, 1.0));
    color = mix(forestSage, color, 0.84);

    float alpha = clamp((halo * 0.38 + core * 0.88) * vAlpha, 0.0, 1.0);
    if (alpha < 0.005) discard;

    gl_FragColor = vec4(color, alpha);
  }
`;

export const ambientDustVertexShader = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;

  uniform float uTime;
  uniform float uPixelRatio;

  varying float vAlpha;
  varying float vDustSeed;

  void main() {
    vec3 pos = position;
    pos.x += sin(uTime * 0.16 + aSeed * 12.0) * 0.35;
    pos.y += cos(uTime * 0.12 + aSeed * 9.0) * 0.28;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float depthScale = clamp(20.0 / max(2.0, -mvPosition.z), 0.5, 3.2);
    gl_PointSize = clamp(aSize * uPixelRatio * depthScale, 1.5, 12.0);

    float distFade = smoothstep(-58.0, -6.0, mvPosition.z);
    float twinkle = 0.45 + 0.55 * sin(uTime * 0.9 + aSeed * 40.0);
    vAlpha = distFade * twinkle * 0.48;
    vDustSeed = aSeed;
  }
`;

export const ambientDustFragmentShader = /* glsl */ `
  varying float vAlpha;
  varying float vDustSeed;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    float glow = smoothstep(0.5, 0.0, dist);
    vec3 sage = vec3(0.42, 0.65, 0.54);
    vec3 crimson = vec3(0.639, 0.11, 0.106);
    vec3 white = vec3(0.96, 0.96, 0.94);
    vec3 accent = mix(sage, crimson, smoothstep(0.36, 0.86, vDustSeed));
    vec3 color = mix(accent, white, smoothstep(0.52, 0.98, vDustSeed) * 0.68);
    gl_FragColor = vec4(color, glow * vAlpha);
  }
`;
