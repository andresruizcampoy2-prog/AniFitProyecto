import { useEffect, useRef } from "react";

const API_URL = "http://localhost:8000/api/sensores/ultimo.php";

export default function TemperatureChart() {
  const canvasRef = useRef(null);

  useEffect(() => {

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const maxPoints = 30;

    let data = Array.from({ length: maxPoints }, () => ({
      temp: 36.5,
      time: Date.now()
    }));


    function draw() {

      const W = canvas.width;
      const H = canvas.height;

      ctx.clearRect(0, 0, W, H);

      const temps = data.map(d => d.temp);

      let min = Math.min(...temps);
      let max = Math.max(...temps);

      if (min === max) {
        min -= 0.5;
        max += 0.5;
      }

      const padding = (max - min) * 0.2;

      min -= padding;
      max += padding;

      const chartHeight = H - 40;
      const chartWidth = W - 50;

      const startX = 40;
      const startY = 10;

      function getY(v) {
        return startY + chartHeight - ((v - min) / (max - min)) * chartHeight;
      }

      function getX(i) {
        return startX + (chartWidth / (data.length - 1)) * i;
      }

      /* GRID */

      ctx.strokeStyle = "#e5e7eb";
      ctx.lineWidth = 1;

      for (let i = 0; i < 5; i++) {

        const y = startY + (chartHeight / 4) * i;

        ctx.beginPath();
        ctx.moveTo(startX, y);
        ctx.lineTo(startX + chartWidth, y);
        ctx.stroke();
      }

      /* TEMPERATURE LINE */

      ctx.beginPath();
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 3;

      data.forEach((p, i) => {

        const x = getX(i);
        const y = getY(p.temp);

        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);

      });

      ctx.stroke();

      /* POINT */

      const last = data[data.length - 1];

      const lastX = getX(data.length - 1);
      const lastY = getY(last.temp);

      ctx.fillStyle = "#f97316";

      ctx.beginPath();
      ctx.arc(lastX, lastY, 4, 0, Math.PI * 2);
      ctx.fill();

      /* LABEL */

      ctx.fillStyle = "#0f172a";
      ctx.font = "bold 14px system-ui";

      ctx.fillText(last.temp.toFixed(1) + " °C", lastX - 30, lastY - 10);


      /* Y AXIS LABELS */

      ctx.fillStyle = "#64748b";
      ctx.font = "12px system-ui";

      ctx.fillText(max.toFixed(1) + "°", 5, startY + 5);
      ctx.fillText(min.toFixed(1) + "°", 5, startY + chartHeight);


      /* TIME */

      const now = new Date(last.time);

      const timeLabel =
        now.getHours().toString().padStart(2, "0") +
        ":" +
        now.getMinutes().toString().padStart(2, "0") +
        ":" +
        now.getSeconds().toString().padStart(2, "0");

      ctx.fillText(timeLabel, lastX - 25, H - 5);
    }


    async function getTemp() {

      try {

        const res = await fetch(API_URL);
        const json = await res.json();

        const temp = json?.datos?.temperatura;

        if (typeof temp !== "number") return;

        data.push({
          temp: temp,
          time: Date.now()
        });

        if (data.length > maxPoints) data.shift();

        draw();

      } catch (e) {}

    }

    draw();

    const interval = setInterval(getTemp, 1500);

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