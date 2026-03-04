import { useEffect, useRef } from "react";

export default function PulseChart() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    let data = Array.from({ length: 10 }, () => 36 + Math.random());

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.beginPath();
      ctx.strokeStyle = "#0ea5e9";
      ctx.lineWidth = 2;

      data.forEach((val, i) => {
        const x = (canvas.width / 9) * i;
        const y = canvas.height - ((val - 35) * 80);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });

      ctx.stroke();

      // puntos
      data.forEach((val, i) => {
        const x = (canvas.width / 9) * i;
        const y = canvas.height - ((val - 35) * 80);
        ctx.fillStyle = "#0ea5e9";
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    draw();

    const interval = setInterval(() => {
      data.push(36 + Math.random());
      data.shift();
      draw();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={300}
      style={{
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(15,23,42,0.1)",
        border: "1px solid #e5e7eb",
        marginTop: "20px"
      }}
    />
  );
}