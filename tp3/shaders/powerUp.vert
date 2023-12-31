varying vec2 vUv;
varying vec3 vNormal;

uniform float normScale;
uniform float normalizationFactor;
uniform float displacement;
uniform float timeFactor;

void main() {
    vNormal = normal;
    vUv = uv;

    // Add a sinusoidal displacement along the Y-axis based on time
    float height = sin(timeFactor) * 0.3; // Adjust the amplitude (0.5 in this case)
    vec4 modelViewPosition = modelViewMatrix * vec4(position + normal * normalizationFactor * (displacement + normScale) + vec3(0.0, 0.0, height), 1.0);

    gl_Position = projectionMatrix * modelViewPosition;
}
