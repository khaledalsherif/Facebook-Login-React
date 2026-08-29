import { useEffect } from "react";
import confetti from "canvas-confetti";

export default function Welcome() {
  useEffect(() => {
    const duration = 3 * 1000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.2 },
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.2 },
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();
  }, []);
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50">
      <h1 className={`text-4xl text-gray-700`}>💞 Welcome 💞</h1>
    </div>
  );
}
