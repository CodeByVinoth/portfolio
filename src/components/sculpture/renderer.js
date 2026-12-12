import { Renderer, Plane, Program, Mesh } from "ogl";
import vertex from "./surface.vert?raw";
import fragment from "./surface.frag?raw";

// The vertex shader wraps this UV plane into three different closed tubes.
// The three weights always sum to one, including mid-transition.
export function createSculpture(canvas) {
  const renderer = new Renderer({ canvas, alpha: true, antialias: false });
  const gl = renderer.gl;
  const geometry = new Plane(gl, { widthSegments: 156, heightSegments: 48 });
  const uniforms = {
    time: { value: 0 },
    rotation: { value: [0, 0, 0] },
    form: { value: [1, 0, 0] },
    scale: { value: 0.235 },
  };
  const program = new Program(gl, {
    vertex,
    fragment,
    uniforms,
    cullFace: gl.BACK,
  });
  if (!gl.getProgramParameter(program.program, gl.LINK_STATUS))
    throw new Error("Shader unavailable");
  const mesh = new Mesh(gl, { geometry, program });
  return {
    resize(size) {
      renderer.setSize(size, size);
      canvas.style.width = canvas.style.height = "100%";
    },
    draw(time, rotation, weights) {
      uniforms.time.value = time;
      uniforms.rotation.value = rotation;
      uniforms.form.value = weights;
      uniforms.scale.value = 0.235 + 0.028 * (1 - weights[0]);
      renderer.render({ scene: mesh });
    },
    dispose() {
      geometry.remove();
      program.remove();
    },
  };
}
