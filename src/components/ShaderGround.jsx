import { shaderMaterial } from "@react-three/drei";
import { extend } from "@react-three/fiber";

const GroundMaterial = shaderMaterial(
  {},
  `
    varying vec2 vUv;

    void main() {
      vUv = uv;

      gl_Position =
      projectionMatrix *
      modelViewMatrix *
      vec4(position,1.0);
    }
  `,
  `
    varying vec2 vUv;

    void main() {

      vec3 color1 = vec3(0.0,0.55,0.0);
      vec3 color2 = vec3(0.0,0.75,0.15);

      float pattern =
      step(0.5, fract(vUv.x * 12.0));

      vec3 color =
      mix(color1,color2,pattern);

      gl_FragColor =
      vec4(color,1.0);
    }
  `
);

extend({ GroundMaterial });

export default function ShaderGround() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[80, 80]} />
      <groundMaterial />
    </mesh>
  );
}