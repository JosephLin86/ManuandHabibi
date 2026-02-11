import { useRef, useState } from "react";
import bg1 from "./assets/bg1.jpg";
import bg2 from "./assets/bg2.jpg";
import bg3 from "./assets/bg3.jpg";
import bg4 from "./assets/bg4.jpg";
import bg5 from "./assets/bg5.jpg";
import bg6 from "./assets/bg6.jpg";



export default function App() {
  const [step, setStep] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [noWon, setNoWon] = useState(false);


  // transform-based dodge offset (keeps layout stable)
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });

  const playAreaRef = useRef(null);
  const noBtnRef = useRef(null);
  const hoverTimeoutRef = useRef(null);


  const getBackground = () => {
    if (noWon) return bg5;
    if (step === 3) return bg4;
    if (step === 0) return bg1;
    if (step === 1) return bg2;
    if (step === 2) return bg3;
    if (step === 4) return bg6;
    return bg1;
  };


  const handleNoEnter = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      moveNoButton();
    }, 280); // delay before moving (increase for easier)
  };

  const handleNoLeave = () => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
    }
  };



  const moveNoButton = () => {
    const area = playAreaRef.current;
    const btn = noBtnRef.current;
    if (!area || !btn) return;

    const padding = 14;

    const areaRect = area.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();

    const areaW = area.clientWidth;
    const areaH = area.clientHeight;

    const btnW = btn.offsetWidth;
    const btnH = btn.offsetHeight;

    // Current top-left of button inside the arena (including current transform)
    const currentLeft = btnRect.left - areaRect.left;
    const currentTop = btnRect.top - areaRect.top;

    // Current translation
    const curX = noOffset.x;
    const curY = noOffset.y;

    // Recover the "base" (untransformed) position inside the arena
    const baseLeft = currentLeft - curX;
    const baseTop = currentTop - curY;

    // Compute allowed translate bounds so button stays fully inside arena
    const minX = padding - baseLeft;
    const maxX = areaW - btnW - padding - baseLeft;

    const minY = padding - baseTop;
    const maxY = areaH - btnH - padding - baseTop;

    // If arena is too small, do nothing
    if (minX > maxX || minY > maxY) return;

    // Pick a new translation within bounds
    const nextX = Math.random() * (maxX - minX) + minX;
    const nextY = Math.random() * (maxY - minY) + minY;

    setNoOffset({
      x: nextX,
      y: nextY,
    });
  };

  const resetAll = () => {
    setStep(0);
    setShowVideo(false);
    setNoWon(false);
    setNoOffset({ x: 0, y: 0 });
  };

  return (
    <div
      className="min-h-screen relative flex items-center justify-center p-6 text-white bg-cover bg-center"
      style={{ backgroundImage: `url(${getBackground()})` }}
    >
      <div className="relative z-10 w-full max-w-4xl 
                        bg-white/0 backdrop-blur-sm 
                        rounded-[2.2rem] 
                        shadow-[0_8px_40px_rgba(0,0,0,0.25)] 
                        px-10 py-12 md:px-16 md:py-14">
        {/* Step 0 */}
        {step === 0 && !showVideo && !noWon &&(
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-5">
              Hi Shehzeen 💛
            </h1>
            <p className="text-white/80 text-lg mb-10">
              This is something really really really really important.
            </p>
            <button
              onClick={() => setStep(1)}
              className="px-7 py-3 rounded-xl bg-white/20 hover:bg-white/30 transition font-semibold text-lg shadow-lg"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 1 */}
        {step === 1 && !showVideo && !noWon &&(
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-5">
              I have one question for you…
            </h1>
            <p className="text-white/80 text-lg mb-10">Ready?</p>
            <button
              onClick={() => setStep(2)}
              className="px-7 py-3 rounded-xl bg-white/20 hover:bg-white/30 transition font-semibold text-lg shadow-lg"
            >
              Reveal it
            </button>
          </div>
        )}

        {/* Step 2 (question) */}
        {step === 2 && !showVideo && !noWon && (
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-10">
              Will you be my Valentine? 💘
            </h1>

            {/* Invisible arena for measuring + keeping runaway inside */}
            <div
              ref={playAreaRef}
              className="relative w-full h-56 md:h-64 overflow-hidden"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="flex gap-5">
                  <button
                    onClick={() => setStep(3)}
                    className="px-7 py-3 rounded-xl bg-pink-500 hover:bg-pink-600 transition font-semibold text-lg shadow-lg"
                  >
                    Yes 💖
                  </button>

                  <button
                    ref={noBtnRef}
                    onPointerEnter={handleNoEnter}
                    onPointerLeave={handleNoLeave}
                    onPointerDown={handleNoEnter}
                    onClick={() => setNoWon(true)}
                    className="px-7 py-3 rounded-xl bg-slate-600 hover:bg-slate-700 
                                transition-transform duration-400 ease-out 
                                font-semibold text-lg shadow-lg"
                    style={{
                      transform: `translate(${noOffset.x}px, ${noOffset.y}px)`,
                    }}
                  >
                    No 🙃
                  </button>
                </div>
              </div>
            </div>

            <p className="text-white/60 mt-4 text-sm">(choose CAREFULLY!!)</p>
          </div>
        )}

        {/* Accepted */}
        {step === 3 && (
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
              YAYYYYY
            </h1>
            <p className="text-white/85 text-lg mb-10">
              YOU ARE NOW MY VALENTINE 💕💕
              <br />
              You're my special crepe cake!
            </p>

            <div className="flex justify-center gap-4">
              

              <button
                onClick={() => setStep(4)}
                className="px-7 py-3 rounded-xl bg-pink-500 hover:bg-pink-600 transition font-semibold text-lg shadow-lg"
              >
                Next 💌
              </button>
            </div>
          </div>
        )}

        {/* Video Page */}
        {step === 4 && (
          <div className="text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-8 drop-shadow-lg">
              A Reminder of US (Me + Racist Girlfriend) 💖
            </h1>

            <div className="w-full max-w-2xl mx-auto space-y-8 mb-10">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <iframe
                  src="https://www.youtube.com/embed/68MtnUCGm6I"
                  title="Video 1"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>


              <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
                <iframe
                  src="https://www.youtube.com/embed/AIl2WVl3Vpg"
                  title="Video 1"
                  className="absolute inset-0 w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>

            <button
              onClick={resetAll}
              className="px-7 py-3 rounded-xl bg-white/20 hover:bg-white/30 transition font-semibold text-lg shadow-lg"
            >
              Restart 💌
            </button>
          </div>
        )}



        {/*if no is pressed */}
        {noWon && (
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
              You said No, so I have eaten Manu and Habibi.
            </h1>

            <p className="text-white/80 text-lg mb-10">
              Why would you make me do such an Asian thing.
            </p>

            <button
              onClick={resetAll}
              className="px-7 py-3 rounded-xl bg-white/20 hover:bg-white/30 transition font-semibold text-lg shadow-lg"
            >
              Undo your mistake
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
