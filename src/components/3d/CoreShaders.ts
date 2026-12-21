export const CORE_VERTEX_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uDistortion;
  uniform vec2 uPointer;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying float vDisplacement;

  // Compact 3D trigonometric harmonic noise (fast, artifact-free)
  float harmonicNoise(vec3 p, float t) {
    float n = sin(p.x * 2.4 + t * 0.9) * cos(p.y * 2.4 - t * 0.7) * sin(p.z * 2.4 + t * 0.8);
    float n2 = sin(p.x * 5.2 - t * 1.1 + p.z * 3.1) * cos(p.y * 4.8 + t * 0.9) * 0.45;
    float n3 = sin(length(p.xy) * 6.0 - t * 1.4) * 0.18;
    return n + n2 + n3;
  }

  void main() {
    vLocalPos = position;
    float h = harmonicNoise(normalize(position) * 1.35, uTime);
    float pointerInfluence = dot(normalize(position.xy), normalize(uPointer + vec2(0.0001))) * length(uPointer) * 0.08;
    float disp = (h * 0.14 + pointerInfluence) * uDistortion;
    vDisplacement = disp;

    vec3 displaced = position + normal * disp;
    vec4 worldPosition = modelMatrix * vec4(displaced, 1.0);
    vWorldPos = worldPosition.xyz;
    vNormal = normalize(normalMatrix * normal);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

export const CORE_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uScrollMix;

  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  varying float vDisplacement;

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(cameraPosition - vWorldPos);
    float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.35);

    // Smooth vertical + displacement + scroll gradient
    float grad = clamp(vLocalPos.y * 0.48 + 0.5 + vDisplacement * 2.2 + uScrollMix * 0.25, 0.0, 1.0);
    vec3 baseColor = mix(uColorB, uColorA, grad);

    // Subtle forensic scanlines sweeping through core surface
    float scan = sin(vLocalPos.y * 34.0 - uTime * 3.2) * 0.5 + 0.5;
    float scanBand = smoothstep(0.72, 1.0, scan) * 0.24;

    // Micro latitude grid highlight
    float latLine = abs(sin(vLocalPos.y * 12.0)) > 0.985 ? 0.25 : 0.0;

    // Deep obsidian inner fill + radiant Fresnel rim
    vec3 innerTint = mix(vec3(0.025, 0.038, 0.068), baseColor * 0.34, 0.62);
    vec3 rimGlow = baseColor * (fresnel * 1.45 + scanBand + latLine);
    vec3 color = innerTint + rimGlow;

    // Soft specular highlight
    vec3 L = normalize(vec3(3.0, 4.0, 5.0));
    vec3 H = normalize(L + V);
    float spec = pow(max(dot(N, H), 0.0), 28.0) * 0.45;
    color += mix(baseColor, vec3(0.95, 0.98, 1.0), 0.55) * spec;

    float alpha = clamp(0.68 + fresnel * 0.32, 0.0, 0.96);
    gl_FragColor = vec4(color, alpha);
  }
`;

export const AURA_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewPos = -mvPos.xyz;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * mvPos;
  }
`;

export const AURA_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorA;
  varying vec3 vNormal;
  varying vec3 vViewPos;
  void main() {
    float rim = pow(1.0 - max(dot(normalize(vNormal), normalize(vViewPos)), 0.0), 3.4);
    gl_FragColor = vec4(uColorA, rim * 0.28);
  }
`;
