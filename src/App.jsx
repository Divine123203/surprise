import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Stars, AlertTriangle } from 'lucide-react';
import Lottie from 'lottie-react';

// Animation URLs: Professional vector animations
const DANCING_BEAR_URL = "https://assets9.lottiefiles.com/packages/lf20_6wByuP.json"; // Dancing bear
const HEART_CAT_URL = "https://assets2.lottiefiles.com/packages/lf20_9S8U7K.json"; // Cat with hearts

const App = () => {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [noScale, setNoScale] = useState(1);
  const [isSuccess, setIsSuccess] = useState(false);
  const [showError, setShowError] = useState(false);
  const [cracks, setCracks] = useState([]);
  const noBtnRef = useRef(null);

  // Initial position for No button
  useEffect(() => {
    resetNoButton();
  }, []);

  const resetNoButton = () => {
    setNoPosition({ x: 0, y: 0 });
    setNoScale(1);
  };

  const moveNoButton = () => {
    const padding = 100;
    const x = Math.random() * (window.innerWidth - padding * 2) - (window.innerWidth / 2 - padding);
    const y = Math.random() * (window.innerHeight - padding * 2) - (window.innerHeight / 2 - padding);
    setNoPosition({ x, y });
    setNoScale(prev => Math.max(prev * 0.85, 0.4));
  };

  const handleNoInteraction = () => moveNoButton();

  const handleNoClick = () => {
    setShowError(true);
    addCrack();
    moveNoButton();
    setTimeout(() => setShowError(false), 800);
  };

  const addCrack = () => {
    const newCrack = {
      id: Date.now(),
      x: Math.random() * 100,
      y: Math.random() * 100,
      rotation: Math.random() * 360,
      scale: 0.5 + Math.random() * 1.5
    };
    setCracks([...cracks, newCrack]);
  };

  const celebrate = () => {
    setIsSuccess(true);
    const count = 200;
    const defaults = { origin: { y: 0.7 } };
    function fire(particleRatio, opts) {
      confetti({ ...defaults, ...opts, particleCount: Math.floor(count * particleRatio) });
    }
    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });

    const scalar = 2;
    const taco = confetti.shapeFromText({ text: '🌮', scalar });
    confetti({ shapes: [taco], particleCount: 50, spread: 70, origin: { y: 0.6 } });
  };

  return (
    <div className="app-container">
      <div className="crack-container">
        {cracks.map(crack => (
          <motion.div
            key={crack.id}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: crack.scale }}
            style={{
              position: 'absolute',
              left: `${crack.x}%`,
              top: `${crack.y}%`,
              transform: `rotate(${crack.rotation}deg)`,
              width: '400px',
              height: '400px',
              backgroundImage: 'url("https://ouch-cdn2.icons8.com/6U6T6l8wS8r5N7-2rYv2yQ_hA-o_5q4pB4I5u_7J-6M/rs:fit:368:368/czM6Ly9pY29uczgu/b3VjaC1wcm9kLmFz/c2V0cy9zdmcvNzQ0/LzM1NGE1MDM5LTQz/YmMtNDY2NC04ZTIw/LTQ5NjViNGY0ZDIx/OS5zdmc.png")',
              backgroundSize: 'contain',
              backgroundRepeat: 'no-repeat'
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        {showError && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="error-flash">
            <div className="error-msg">
              <AlertTriangle size={48} style={{ verticalAlign: 'middle', marginRight: '1rem' }} />
              SYSTEM ERROR: UNAUTHORIZED ACTION
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 1.1 }}
            className="content-wrapper"
          >
            <h1>Do you want to have an amazing day?</h1>
            <div className="star-icon">⭐</div>
            <div className="button-group">
              <motion.button
                className="btn btn-yes"
                onClick={celebrate}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Yes! 💚
              </motion.button>
              <motion.button
                ref={noBtnRef}
                className="btn btn-no"
                animate={{ x: noPosition.x, y: noPosition.y, scale: noScale }}
                onMouseEnter={handleNoInteraction}
                onClick={handleNoClick}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                No 💔
              </motion.button>
            </div>
            <p className="footer-text">Click "Yes" for something special!</p>
          </motion.div>
        ) : (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            className="content-wrapper success-screen"
          >
            <div className="success-header">
              <motion.img
                src="https://img.icons8.com/color/200/confetti.png"
                className="party-popper"
                animate={{ rotate: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
              <h1>YAAAAY!</h1>
              <motion.img
                src="https://img.icons8.com/color/200/confetti.png"
                className="party-popper"
                animate={{ rotate: [10, -10, 10] }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            </div>
            <p className="success-subtext">You made the right choice! ✨</p>
            <div className="characters-layout">
              <div className="character-box">
                <motion.img
                  src="https://em-content.zobj.net/source/apple/391/bear_1f43b.png"
                  alt="Bear"
                  animate={{ y: [0, -20, 0], rotate: [-5, 5, -5] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                  className="main-character-styled"
                />
              </div>
              <div className="character-box">
                <motion.img
                  src="https://em-content.zobj.net/source/apple/391/smiling-cat-with-heart-eyes_1f63b.png"
                  alt="Cat"
                  animate={{ scale: [1, 1.15, 1], rotate: [3, -3, 3] }}
                  transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                  className="main-character-styled"
                />
              </div>
            </div>
            <button className="btn btn-yes" style={{ padding: '0.8rem 2rem', fontSize: '1.2rem', marginTop: '3rem' }} onClick={() => { setIsSuccess(false); setCracks([]); resetNoButton(); }}>
              Try again?
            </button>
          </motion.div >
        )}
      </AnimatePresence >
    </div >
  );
};

export default App;
