import { useEffect, useRef } from "react";

export default function TemperatureChart() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let data = Array.from({ length: 20 }, () => 36 + Math.random() * 1.5);

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.beginPath();
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 2;

      data.forEach((val, i) => {
        const x = (canvas.width / (data.length - 1)) * i;
        const y = canvas.height - ((val - 35) * 60);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });

      ctx.stroke();
    }

    draw();

    const interval = setInterval(() => {
      data.push(36 + Math.random() * 1.5);
      data.shift();
      draw();
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={700}
      height={260}
      style={{
        background: "white",
        borderRadius: "12px",
        boxShadow: "0 10px 25px rgba(15,23,42,0.1)",
        border: "1px solid #e5e7eb",
        marginTop: "10px"
      }}
    />
  );
}