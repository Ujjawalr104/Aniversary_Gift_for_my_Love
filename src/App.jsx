
import { useEffect, useRef, useState } from "react";
import "./App.css";

const pages = [
  { top: "Pal pal dil ke paas", bottom: "Tum rahati ho" },
  { top: "Jivan mithi pyaas", bottom: "Ye kahati ho" },
  { top: "Har shaam aankhon par", bottom: "Tera aanchal laharaaye" },
  { top: "Har raat yaadon ki", bottom: "Baraat le aaye" },
  { top: "Main saans leta hoon", bottom: "Teri khushboo aati hai" },
  { top: "Ek mahaka mahaka sa", bottom: "Paigaam laati hai" },
  { top: "Mere dil ki dhadkan bhi", bottom: "Tere geet gaati hai" },
  { top: "Kal tujhko dekha tha", bottom: "Maine apne aangan mein" },
  { top: "Jaise kah rahi thi tum", bottom: "Mujhe baandh lo bandhan mein" },
  { top: "Ye kaisa rishta hai", bottom: "Ye kaise sapne hain" },
  { top: "Begaane hokar bhi", bottom: "Kyun lagte apne hain" },
  { top : "mein soch mein rahta hu", bottom: "dar dar ke khta hu"},
  { top: "Tum sochogi kyun itna", bottom: "Main tumse pyaar karun" },
  { top: "Tum samjhogi deewana", bottom: "Main bhi ikraar karun" },
  { top: "Deewanon ki ye baatein", bottom: "Deewane jaante hain" },
  { top: "Jalne mein kya maza hai", bottom: "Parwaane jaante hain" },
  { top: "tum yunhi jalate rehna", bottom: "Aa Aaker Khabon mein"},
  { top: "Pal pal dil ke paas", bottom: "Tum rahati ho ♡" },
];

const memoryQuotes = [
  "Somewhere between ordinary days, you became my favorite.",
  "Your smile is my favorite kind of sunshine.",
  "With you, even silence feels beautiful.",
  "Every moment with you becomes a memory worth keeping.",
  "You make my little world feel complete.",
  "If happiness had a face, it would look like you.",
  "My favorite place will always be beside you.",
  "I never knew a person could feel like home.",
  "You are the sweetest part of my every day.",
  "In a world full of people, my heart found you.",
  "I wish I could pause time whenever I'm with you.",
  "You make my heart smile in ways words cannot explain.",
  "Some connections are simply written in the stars.",
  "I would choose you in every lifetime.",
  "Every love story is special, but ours is my favorite.",
  "And if I had to begin again, I'd still find you. ♡",
];

const photoCaptions = [
  "Our first little memory ♡",
  "That beautiful smile 🌷",
  "A moment with you ✨",
  "Together feels better 💗",
  "My favorite view ♡",
  "Little moments, big feelings",
  "Just you and me 🌸",
  "My kind of happiness",
  "A day to remember ✨",
  "Forever my favorite person",
  "Lost in this moment ♡",
  "Happiness looks like this",
  "A little piece of forever",
  "My sweetest blessing 🌷",
  "One heart, countless memories",
  "Always and forever ♡",
];

const imageOrder = [
  5, 6, 8, 1,
  4, 3, 7, 2,
  9, 10, 12, 11,
  13, 15, 14, 16,17,18
];

// Automatic page-flip timestamps in seconds
const spreadStartTimes = [
  34,   // 00:36
  105,  // 01:45
  120,  // 02:00
  134,  // 02:14
  175,  // 02:55
  190,  // 03:10
  240,  // 04:00
  253, // 04:13
  269  // 04:21
];

function App() {
  const [expanded, setExpanded] = useState(false);
  const [spreadReady, setSpreadReady] = useState(false);
  const [coverOpened, setCoverOpened] = useState(false);
  const [pagesVisible, setPagesVisible] = useState(false);

  // -1 means the initial decorative blank spread
  const [currentSpread, setCurrentSpread] = useState(-1);
  const [turningDirection, setTurningDirection] = useState(null);

  const audioRef = useRef(null);
  const currentSpreadRef = useRef(-1);
  const turningRef = useRef(false);
  const turnTimeoutRef = useRef(null);

  // Open the book and start the song
  const openBook = () => {
    if (expanded) return;

    setExpanded(true);

    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.volume = 0.65;

      audioRef.current.play().catch((error) => {
        console.log("Audio playback could not start:", error);
      });
    }

    setTimeout(() => setSpreadReady(true), 800);
    setTimeout(() => setCoverOpened(true), 1700);
    setTimeout(() => setPagesVisible(true), 2550);
  };

  // Automatically flip pages when the song reaches each timestamp
  useEffect(() => {
    const audio = audioRef.current;

    if (!audio || !pagesVisible) return;

    const handleAudioTimeUpdate = () => {
      if (turningRef.current) return;

      const nextFlipIndex = currentSpreadRef.current + 1;

      if (nextFlipIndex >= spreadStartTimes.length) return;

      const requiredTime = spreadStartTimes[nextFlipIndex];

      if (audio.currentTime < requiredTime) return;

      // Prevent repeated flips while the animation is running
      turningRef.current = true;
      setTurningDirection("next");

      turnTimeoutRef.current = setTimeout(() => {
        const nextSpread = currentSpreadRef.current + 1;

        currentSpreadRef.current = nextSpread;
        setCurrentSpread(nextSpread);

        turningRef.current = false;
        setTurningDirection(null);
      }, 950);
    };

    audio.addEventListener("timeupdate", handleAudioTimeUpdate);

    return () => {
      audio.removeEventListener("timeupdate", handleAudioTimeUpdate);
    };
  }, [pagesVisible]);

  // Clean up an unfinished animation if the component unmounts
  useEffect(() => {
    return () => {
      if (turnTimeoutRef.current) {
        clearTimeout(turnTimeoutRef.current);
      }
    };
  }, []);

  // Decorative blank pages shown before the first timestamp
  const renderBlankPage = (side) => {
    return (
      <div className={`inside-page ${side}`} key={`blank-${side}`}>
        <div className="page-texture" />

        <div className="page-content">
          <span className="page-flower">
            {side === "left-page" ? "🌸" : "🌷"}
          </span>

          <h3>A Little Surprise</h3>

          <div className="page-divider">♡ ✿ ♡</div>

          <p className="memory-text">
            Every beautiful story begins with a little moment.
          </p>

          <span className="page-flower">♡</span>
        </div>
      </div>
    );
  };

  // Render an individual photo page
  const renderPhotoPage = (number, side) => {
    const lyric = pages[number - 1];
    const imagePath = `${import.meta.env.BASE_URL}images/${imageOrder[number - 1]}.jpeg`;

    return (
      <div
        className={`inside-page ${side}`}
        key={`${side}-${number}`}
      >
        <div className="page-texture" />

        <div className="page-content">
          <div className="page-lyric page-lyric-top">
            {lyric.top}
          </div>

          <span className="page-flower">
            {side === "left-page" ? "🌸" : "🌷"}
          </span>

          <h3>
            {number === 1
              ? "Our Little Story"
              : number === 2
              ? "Dear You..."
              : "Beautiful Memories"}
          </h3>

          <div className="page-divider">♡ ✿ ♡</div>

          <div className="polaroid">
            <div className="photo-frame">
              <img
                src={imagePath}
                alt={`Memory ${number}`}
                className={`memory-photo photo-${number}`}
              />
            </div>

            <p className="photo-caption">
              {photoCaptions[number - 1]}
            </p>
          </div>

          <p className="memory-text">
            "{memoryQuotes[number - 1]}"
          </p>

          <div className="page-lyric page-lyric-bottom">
            {lyric.bottom}
          </div>

          <span className="page-number">
            {String(number).padStart(2, "0")}
          </span>
        </div>
      </div>
    );
  };

  // Render the animated page-turning sheet
  const renderTurningSheet = () => {
    if (!turningDirection) return null;

    const frontNumber =
      currentSpread * 2 + 2;

    const backNumber =
      currentSpread * 2 + 3;

    const renderTurnFace = (number, faceClass) => {
      const lyric = pages[number - 1];

      // The first flip starts from a blank decorative page
      if (number < 1 || number > pages.length) {
        return (
          <div className={`turn-face ${faceClass}`}>
            <div className="turn-paper-texture" />
            <span className="turn-page-number">♡</span>
          </div>
        );
      }

      return (
        <div className={`turn-face ${faceClass}`}>
          <div className="turn-paper-texture" />

          <div className="turn-lyric turn-lyric-top">
            {lyric.top}
          </div>

          <div className="turn-photo">
            <img
              src={`${import.meta.env.BASE_URL}images/${imageOrder[number - 1]}.jpeg`}
              alt={`Memory ${number}`}
            />
          </div>

          <div className="turn-lyric turn-lyric-bottom">
            {lyric.bottom}
          </div>

          <span className="turn-page-number">
            {String(number).padStart(2, "0")}
          </span>
        </div>
      );
    };

    return (
      <div className="page-turn-sheet turn-next">
        {renderTurnFace(frontNumber, "turn-front")}
        {renderTurnFace(backNumber, "turn-back")}
      </div>
    );
  };

  return (
    <main
      className={`welcome-screen ${
        expanded ? "is-expanded" : ""
      }`}
    >
      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/pal-pal-dil-ke-paas.mp3`}
        preload="auto"
      />

      <div className="petals">
        <span>🌸</span>
        <span>🌷</span>
        <span>✿</span>
        <span>🌸</span>
        <span>♡</span>
        <span>🌹</span>
      </div>

      {expanded && (
        <div className="expanded-decorations">
          <span className="decor decor-1">🌹</span>
          <span className="decor decor-2">♡</span>
          <span className="decor decor-3">🌸</span>
          <span className="decor decor-4">✨</span>
          <span className="decor decor-5">💗</span>
          <span className="decor decor-6">🌷</span>
          <span className="decor decor-7">✧</span>
          <span className="decor decor-8">🎀</span>
          <span className="decor decor-9">♡</span>
          <span className="decor decor-10">🌸</span>
        </div>
      )}

      <div className="welcome-content">
        <p className="top-label">A LITTLE GIFT FOR YOU</p>

        <h1>
          Some feelings
          <br />
          live between pages.
        </h1>

        <p className="subtitle">
          A little book, made with love ♡
        </p>

        <div
          className={`book-container
            ${spreadReady ? "spread-ready" : ""}
            ${coverOpened ? "cover-opened" : ""}
            ${pagesVisible ? "pages-visible" : ""}
          `}
          onClick={!expanded ? openBook : undefined}
        >
          <div className="book">
            {pagesVisible && (
              <>
                {currentSpread === -1 ? (
                  <>
                    {renderBlankPage("left-page")}
                    {renderBlankPage("right-page")}
                  </>
                ) : (
                  <>
                    {renderPhotoPage(
                      currentSpread * 2 + 1,
                      "left-page"
                    )}

                    {renderPhotoPage(
                      currentSpread * 2 + 2,
                      "right-page"
                    )}
                  </>
                )}

                {renderTurningSheet()}
              </>
            )}

            <div className="book-pages">
              <div className="book-cover">
                <div className="cover-content">
                  <span className="flower">🌹</span>

                  <h2>
                    Pal Pal
                    <br />
                    Dil Ke Paas
                  </h2>

                  <span className="book-decoration">✿</span>

                  <p>A LITTLE BOOK OF MEMORIES</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          className="open-button"
          onClick={openBook}
          disabled={expanded}
        >
          Open your little book ♡
        </button>

        <p className="bottom-note">
          Made with love, just for you.
        </p>
      </div>
    </main>
  );
}

export default App;
