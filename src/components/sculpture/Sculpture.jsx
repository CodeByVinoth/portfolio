import { useEffect, useRef, useState } from "react";
import { createSculpture } from "./renderer";

function weightsFor(index) {
  return [0, 1, 2].map((i) => Number(i === index));
}

function animate(canvas, onReady) {
  const scene = createSculpture(canvas);
  let time = 0,
    last = 0,
    frame,
    visible = false,
    ready = false;
  let playing = false,
    target = 0,
    transition = 1;
  let weights = weightsFor(0),
    start = weights;
  let pointerX = 0,
    pointerY = 0,
    yaw = 0,
    pitch = 0;
  let spin = 0,
    turn = 0,
    drag = null,
    scroll = 0;
  let maxSize = 1152,
    frames = 0,
    elapsed = 0;

  function draw(now) {
    frame = null;
    const dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;
    if (playing) time += dt;
    const follow = 1 - Math.exp(-dt * (drag ? 19 : 5));
    yaw += (pointerX - yaw) * follow;
    pitch += (pointerY - pitch) * follow;
    spin += (turn - spin) * follow;
    scroll +=
      (Math.min(1, window.scrollY / window.innerHeight) - scroll) * follow;
    if (transition < 1) {
      transition = Math.min(transition + dt / 1.05, 1);
      const ease = transition * transition * (3 - 2 * transition);
      weights = start.map((w, i) => w + (Number(i === target) - w) * ease);
    }
    const rotation = [
      -0.27 + 0.21 * Math.sin(time * 0.44) + pitch,
      0.08 + 0.28 * Math.sin(time * 0.37) + yaw,
      -0.31 + 0.094 * time + spin + scroll * 1.4,
    ];

    // Limit pixel cost on devices that can't sustain the animation.
    if (playing && dt > 0 && canvas.width > 560) {
      elapsed += dt;
      if (++frames === 8) {
        if (elapsed / frames > 0.041) {
          maxSize = Math.max(560, Math.round(canvas.width * 0.74));
          scene.resize(maxSize);
        }
        frames = elapsed = 0;
      }
    }
    scene.draw(time, rotation, weights);
    if (!ready) {
      ready = true;
      onReady();
    }
    if (playing) requestDraw();
  }
  function requestDraw() {
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }
  function resize() {
    const size = Math.round(
      Math.min(
        maxSize,
        canvas.clientWidth * Math.max(1.35, window.devicePixelRatio),
      ),
    );
    if (size && canvas.width !== size) scene.resize(size);
    requestDraw();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    last = 0;
    if (visible) requestDraw();
    else {
      cancelAnimationFrame(frame);
      frame = null;
    }
  });
  observer.observe(canvas);
  const sizes = new ResizeObserver(resize);
  sizes.observe(canvas);
  function down(e) {
    if (!e.isPrimary || e.button !== 0 || !playing) return;
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY, spin: turn };
  }
  function move(e) {
    if (!e.isPrimary || !playing) return;
    if (drag) {
      turn = drag.spin + ((e.clientX - drag.x) * 5) / canvas.clientWidth;
      pointerY = ((e.clientY - drag.y) * 3) / canvas.clientHeight;
      pointerX = 0;
    } else if (e.pointerType === "mouse") {
      pointerX = 0.38 * (e.clientX / window.innerWidth - 0.5);
      pointerY = 0.34 * (e.clientY / window.innerHeight - 0.5);
    }
  }
  function release() {
    drag = null;
    pointerX = pointerY = 0;
  }
  canvas.addEventListener("pointerdown", down);
  window.addEventListener("pointermove", move);
  canvas.addEventListener("lostpointercapture", release);
  return {
    update(next, stopped) {
      playing = !stopped;
      if (next !== target) {
        start = weights;
        transition = 0;
        target = next;
        turn += 1.05;
      }
      if (stopped) {
        release();
        if (transition < 1) {
          weights = weightsFor(next);
          transition = 1;
          spin = turn;
        }
        last = 0;
      }
      requestDraw();
    },
    dispose() {
      observer.disconnect();
      sizes.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      canvas.removeEventListener("lostpointercapture", release);
      scene.dispose();
    },
  };
}

export default function Sculpture({ index, paused }) {
  const canvas = useRef(null);
  const player = useRef(null);
  const [ready, setReady] = useState(false);
  const [lost, setLost] = useState(false);
  useEffect(() => {
    const element = canvas.current;
    const restore = () => setLost(false);
    element.addEventListener("webglcontextrestored", restore);
    return () => element.removeEventListener("webglcontextrestored", restore);
  }, []);
  useEffect(() => {
    const element = canvas.current;
    if (
      lost ||
      !element.getContext("webgl2", { alpha: true, antialias: false })
    )
      return;
    function onLoss(e) {
      e.preventDefault();
      setReady(false);
      setLost(true);
    }
    try {
      player.current = animate(element, () => setReady(true));
    } catch {
      // Keep the rendered poster and shape selector on unsupported devices.
      return;
    }
    element.addEventListener("webglcontextlost", onLoss);
    return () => {
      element.removeEventListener("webglcontextlost", onLoss);
      player.current.dispose();
      player.current = null;
    };
  }, [lost]);
  useEffect(() => player.current?.update(index, paused), [index, paused, lost]);
  return (
    <div className="sculpture" aria-hidden="true">
      {!ready && (
        <img key={index} alt="" src={"/form-" + (index + 1) + ".webp"} />
      )}
      <canvas
        ref={canvas}
        onPointerMove={(e) => {
          const hint = e.currentTarget.nextElementSibling;
          hint.style.transform =
            "translate(" +
            e.nativeEvent.offsetX +
            "px," +
            e.nativeEvent.offsetY +
            "px)";
        }}
        className={ready && !paused ? "live" : ""}
      />
      <span className="drag-hint mono">Drag</span>
    </div>
  );
}
