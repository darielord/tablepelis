import { useEffect, useRef } from "react";

export function GameCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;

    if (canvas === null) {
      return;
    }

    const ctx = canvas.getContext("2d");

    if (ctx === null) {
      return;
    }

    ctx.fillStyle = "gray";

    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }, []);

  return <canvas ref={ref} width={640} height={360}></canvas>;
}
