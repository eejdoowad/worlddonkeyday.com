import fs from "fs";
import path from "path";

const greetings = `
To the Most Excellent Magnificence
To the Paragon of Virtue and Wisdom
To the Esteemed and Incomparable
To the Luminary of Our Age
To the Right Honorable and Exceedingly Generous
To the Font of All Knowledge
To the Illustrious and Resplendent
To the Bearer of Unparalleled Grace and Charm
To the Apex of Human Achievement
To the Grand Poobah
To the Most Revered
To the Seductive Enchantress
To the Keeper of the Sacred Flame
To the Supreme Commander of All That Is Good
To the Benevolent Dictator of My Heart
To the Architect of My Dreams
To the Grand High Exalted Mystic Ruler
Greetings, O Wise and Wonderful
To the Gatekeeper of Destiny
To the Celestial Being Who Graciously Bestows Their Presence Upon Us
To the All-Knowing, All-Seeing
To the Keeper of the Universe's Secrets
To my favorite dookie
My Dearest Darling Angel Muffin
To the Object of My Undying Affection
To the Sun, Moon, and Stars of My Life
To the Breath That Fills My Lungs
To the Beat of My Heart
To My One True Love
My Sweetest, Most Adorable Cupcake
To My Soulmate, My Destiny, My Everything
To the Fire in My Soul
My Precious, My Beloved, My One and Only
To the Sparkle in My Eye
To the Air I Breathe
My Darling Pumpkin Pie
To My Sweet Little Buttercup
To the Twinkle in My Eye
To My Beloved Snugglebunny
My Dearest Cuddlebug
To My Beautiful Marshmallow
To the Jelly to My Peanut Butter
To the Syrup to My Waffles
To the Cheese to My Macaroni
My Darling Dumpling
My One and Only Gummy Bear
Greetings, Earthling!
Ahoy, Matey!
What Up, Dawg?
Wassup, Buttercup?
Greetings and Salutations!
To the Supreme Ruler of the Remote Control
To the Biggest Person I Know
To the One and Only
To Whom It May Concern (Especially You)
To the Person Who Really Ought to Know Better
To the Supposedly Responsible Party
To the Individual Who Claims to Be
To the One Who Knows What They Did
Addressed to the Offender of My Delicate Sensibilities
Dear Stinky
To the One Who Should Be Ashamed
Open only by the guilty party
May the Force Be With You
For your eyes only
`;

// Read and parse CSV data
function readCSV(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  const lines = content.trim().split("\n");
  const headers = lines[0].split(",");

  return lines.slice(1).map((line) => {
    const values = [];
    let current = "";
    let inQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];
      if (char === '"') {
        inQuotes = !inQuotes;
      } else if (char === "," && !inQuotes) {
        values.push(current.trim());
        current = "";
      } else {
        current += char;
      }
    }
    values.push(current.trim());

    const row = {};
    headers.forEach((header, index) => {
      row[header.trim()] = values[index]?.trim() || "";
    });
    return row;
  });
}

// Generate random exciting emojis
function generateRandomEmojis() {
  const excitingEmojis = [
    "🎉",
    "🎊",
    "✨",
    "🌟",
    "💫",
    "⭐",
    "🔥",
    "💥",
    "⚡",
    "🌈",
    "🎈",
    "🎁",
    "🎀",
    "💎",
    "👑",
    "🏆",
    "🥳",
    "🎭",
    "🎪",
    "🎨",
    "🎵",
    "🎶",
    "🎸",
    "🎺",
    "🎻",
    "🥁",
    "🎤",
    "🎧",
    "🎬",
    "🎮",
    "🚀",
    "🛸",
    "🌠",
    "☄️",
    "🌌",
    "🔮",
    "💫",
    "🌟",
    "⭐",
    "✨",
    "🎯",
    "🎲",
    "🃏",
    "🎰",
    "🎳",
    "🏅",
    "🥇",
    "🥈",
    "🥉",
    "🏵️",
    "🌺",
    "🌸",
    "🌼",
    "🌻",
    "🌷",
    "🌹",
    "💐",
    "🌿",
    "🍀",
    "🌱",
    "🦄",
    "🐲",
    "🐉",
    "🦋",
    "🦚",
    "🦜",
    "🐠",
    "🐙",
    "🦑",
    "🐚",
    "🍭",
    "🍬",
    "🍫",
    "🍰",
    "🧁",
    "🍪",
    "🍩",
    "🍨",
    "🍧",
    "🍦",
    "🎂",
    "🍾",
    "🥂",
    "🍻",
    "🍺",
    "🍷",
    "🥃",
    "🍸",
    "🍹",
    "🥤",
  ];

  const numEmojis = Math.floor(Math.random() * 10) + 1; // 1-10 emojis
  const selectedEmojis = [];

  for (let i = 0; i < numEmojis; i++) {
    const randomEmoji =
      excitingEmojis[Math.floor(Math.random() * excitingEmojis.length)];
    selectedEmojis.push(randomEmoji);
  }

  return selectedEmojis.join(" ");
}

// Generate HTML template for a holiday
function generateHTML(holiday, prevDate, nextDate) {
  const monthNum = getMonthNumber(holiday.Month);
  const dayNum = holiday.Day.padStart(2, "0");
  const imagePath = `img/${monthNum}-${dayNum}.png`;
  const randomEmojis = generateRandomEmojis();

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${holiday.Holiday}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            height: 100vh;
            background-image: url('${imagePath}');
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            display: flex;
            flex-direction: column;
            justify-content: flex-end;
            align-items: center;
            font-family: 'Comic Sans MS', 'Times New Roman', cursive, sans-serif;
            color: white;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.7);
            position: relative;
            overflow: hidden;
            cursor: none;
        }
        
        /* Custom animated cursor */
        .custom-cursor {
            position: fixed;
            width: 30px;
            height: 30px;
            border-radius: 50%;
            background: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080);
            background-size: 300% 300%;
            animation: rainbow 2s ease infinite, cursorPulse 1.5s ease-in-out infinite, cursorRotate 3s linear infinite;
            pointer-events: none;
            z-index: 10001;
            box-shadow: 
                0 0 10px rgba(255, 0, 0, 0.8),
                0 0 20px rgba(255, 128, 0, 0.6),
                0 0 30px rgba(255, 255, 0, 0.4),
                0 0 40px rgba(0, 255, 0, 0.3);
            filter: brightness(1.2) saturate(1.5);
            transform: translate(-50%, -50%);
        }
        
        .custom-cursor::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 8px;
            height: 8px;
            background: white;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            box-shadow: 0 0 5px rgba(255, 255, 255, 0.8);
        }
        
        .custom-cursor::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 50px;
            height: 50px;
            border: 2px solid;
            border-image: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080) 1;
            border-radius: 50%;
            transform: translate(-50%, -50%);
            animation: cursorOrbit 2s linear infinite;
            opacity: 0.6;
        }
        
        @keyframes cursorPulse {
            0%, 100% {
                transform: translate(-50%, -50%) scale(1);
            }
            50% {
                transform: translate(-50%, -50%) scale(1.2);
            }
        }
        
        @keyframes cursorRotate {
            0% {
                transform: translate(-50%, -50%) rotate(0deg);
            }
            100% {
                transform: translate(-50%, -50%) rotate(360deg);
            }
        }
        
        @keyframes cursorOrbit {
            0% {
                transform: translate(-50%, -50%) rotate(0deg) scale(1);
            }
            50% {
                transform: translate(-50%, -50%) rotate(180deg) scale(1.1);
            }
            100% {
                transform: translate(-50%, -50%) rotate(360deg) scale(1);
            }
        }
        
        /* Cursor trail effect */
        .cursor-trail {
            position: fixed;
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080);
            background-size: 300% 300%;
            animation: rainbow 1s ease infinite, trailFade 0.8s ease-out forwards;
            pointer-events: none;
            z-index: 10000;
            box-shadow: 0 0 8px currentColor;
        }
        
        @keyframes trailFade {
            0% {
                opacity: 1;
                transform: scale(1);
            }
            100% {
                opacity: 0;
                transform: scale(0.3);
            }
        }
        
        .page-transition {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-size: 400% 400%;
            animation: pageTransition 0.8s ease-in-out;
            z-index: 10000;
            pointer-events: none;
            opacity: 0;
            transform: scale(0);
        }
        
        .page-transition::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(1px);
            z-index: 1;
        }
        
        .page-transition::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at center, rgba(255, 255, 255, 0.15) 0%, rgba(255, 255, 255, 0.05) 50%, transparent 70%);
            z-index: 2;
        }
        
        @keyframes pageTransition {
            0% {
                opacity: 0;
                transform: scale(0) rotate(0deg);
            }
            50% {
                opacity: 0.3;
                transform: scale(1.2) rotate(180deg);
            }
            100% {
                opacity: 0;
                transform: scale(2) rotate(360deg);
            }
        }
        
        @keyframes rainbow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        
        .particle {
            position: fixed;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: particleFloat 2.5s ease-out forwards;
            box-shadow: 0 0 15px currentColor;
            filter: brightness(1.3) saturate(1.5);
            will-change: transform, opacity;
        }
        
        @keyframes particleFloat {
            0% {
                opacity: 1;
                transform: translate3d(0, 0, 0) scale(1.2);
            }
            100% {
                opacity: 0;
                transform: translate3d(0, -80px, 0) scale(0.3);
            }
        }
        
        .content {
            text-align: center;
            padding: 2rem;
            background: linear-gradient(transparent, rgba(0, 0, 0, 0.3));
            width: 100%;
        }
        
        .content::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: radial-gradient(circle at center, rgba(0, 0, 0, 0.2) 0%, transparent 70%);
            pointer-events: none;
            z-index: -1;
        }
        
        .greeting-text {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            white-space: normal;
            overflow-wrap: anywhere;
            background: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080);
            background-size: 300% 300%;
            animation: rainbow 6s ease infinite;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            color: transparent;
            background-clip: text;
            position: fixed;
            top: 30%;
            left: 50%;
            transform: translate3d(-50%, -50%, 0);
            z-index: 100;
            pointer-events: none;
            transition: transform 2s ease-in-out;
            text-shadow: none;
            will-change: transform, background-position;
            transform-origin: center center;
            display: none;
        }
        
        .holiday-title {
            font-size: 2.5rem;
            font-weight: bold;
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            white-space: normal;
            overflow-wrap: anywhere;
            background: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080);
            background-size: 300% 300%;
            animation: rainbow 6s ease infinite;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            color: transparent;
            background-clip: text;
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate3d(-50%, -50%, 0);
            z-index: 100;
            pointer-events: none;
            transition: transform 2s ease-in-out;
            text-shadow: none;
            will-change: transform, background-position;
            transform-origin: center center;
        }
        
        .holiday-date {
            font-size: 1.8rem;
            font-weight: bold;
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            white-space: normal;
            overflow-wrap: anywhere;
            background: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080);
            background-size: 300% 300%;
            animation: rainbow 6s ease infinite;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            color: transparent;
            background-clip: text;
            position: fixed;
            top: 40%;
            left: 50%;
            transform: translate3d(-50%, -50%, 0);
            z-index: 100;
            pointer-events: none;
            transition: transform 2s ease-in-out;
            text-shadow: none;
            will-change: transform, background-position;
            transform-origin: center center;
        }
        
        .holiday-description {
            font-size: 1.2rem;
            line-height: 1.4;
            max-width: 800px;
            margin: 0 auto;
            overflow-wrap: anywhere;
            background: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080);
            background-size: 300% 300%;
            animation: rainbow 6s ease infinite;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            color: transparent;
            background-clip: text;
            position: fixed;
            top: 60%;
            left: 50%;
            transform: translate3d(-50%, -50%, 0);
            z-index: 100;
            pointer-events: none;
            transition: transform 2.5s ease-in-out;
            text-shadow: 
                0 0 1px rgba(255, 255, 255, 0.8),
                1px 1px 1px rgba(0, 0, 0, 0.7);
            will-change: transform, background-position;
            transform-origin: center center;
        }
        
        .nav-arrow {
            position: fixed;
            font-size: 2.5rem;
            font-family: 'Comic Sans MS', 'Times New Roman', cursive, sans-serif;
            text-decoration: none;
            background: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080);
            background-size: 300% 300%;
            animation: rainbow 6s ease infinite, navPulse 2s ease-in-out infinite, navFloat 4s ease-in-out infinite;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            color: transparent;
            background-clip: text;
            border-radius: 50%;
            width: 80px;
            height: 80px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
            text-shadow: 
                0 0 6px rgba(255, 255, 255, 0.4),
                3px 3px 6px rgba(0, 0, 0, 0.9),
                6px 6px 12px rgba(0, 0, 0, 0.7),
                9px 9px 18px rgba(0, 0, 0, 0.5);
            border: 4px solid;
            border-image: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080) 1;
            box-shadow: 
                0 0 20px rgba(255, 0, 0, 0.5),
                0 0 40px rgba(255, 128, 0, 0.3),
                0 0 60px rgba(255, 255, 0, 0.2),
                inset 0 0 20px rgba(255, 255, 255, 0.1);
            overflow: hidden;
            z-index: 1000;
        }
        
        @keyframes navFloat {
            0%, 100% {
                transform: translateY(0px) rotate(0deg);
            }
            25% {
                transform: translateY(-10px) rotate(1deg);
            }
            50% {
                transform: translateY(-5px) rotate(-1deg);
            }
            75% {
                transform: translateY(-15px) rotate(0.5deg);
            }
        }
        
        .nav-arrow::before {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: conic-gradient(from 0deg, transparent, rgba(255, 255, 255, 0.3), transparent);
            animation: navRotate 3s linear infinite;
            z-index: -1;
        }
        
        .nav-arrow::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, transparent 70%);
            border-radius: 50%;
            transform: translate(-50%, -50%);
            transition: all 0.3s ease;
            z-index: -1;
        }
        
        @keyframes navPulse {
            0%, 100% {
                transform: scale(1);
                filter: brightness(1);
            }
            50% {
                transform: scale(1.05);
                filter: brightness(1.2);
            }
        }
        
        @keyframes navRotate {
            0% {
                transform: rotate(0deg);
            }
            100% {
                transform: rotate(360deg);
            }
        }
        
        /* Phenomena animations */
        .phenomenon {
            position: fixed;
            pointer-events: none;
            z-index: 5000;
        }
        
        
        
        /* Fire */
        .fire {
            position: absolute;
            width: 80px;
            height: 120px;
            background: radial-gradient(ellipse at center bottom, #ff0000 0%, #ff4500 20%, #ff6500 40%, #ff8500 60%, #ffff00 80%, transparent 100%);
            border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
            animation: fireFlicker 0.8s ease-in-out infinite;
            box-shadow: 0 0 50px #ff0000, 0 0 100px #ff4500, 0 0 150px #ff6500;
            filter: brightness(1.5) contrast(1.3);
        }
        
        @keyframes fireFlicker {
            0%, 100% {
                transform: scale(1) rotate(-5deg) skewX(2deg);
                opacity: 1;
            }
            12.5% {
                transform: scale(1.3) rotate(3deg) skewX(-1deg);
                opacity: 1;
            }
            25% {
                transform: scale(0.8) rotate(-2deg) skewX(3deg);
                opacity: 0.9;
            }
            37.5% {
                transform: scale(1.2) rotate(4deg) skewX(-2deg);
                opacity: 1;
            }
            50% {
                transform: scale(0.9) rotate(-3deg) skewX(1deg);
                opacity: 0.95;
            }
            62.5% {
                transform: scale(1.4) rotate(2deg) skewX(-3deg);
                opacity: 1;
            }
            75% {
                transform: scale(0.7) rotate(-4deg) skewX(2deg);
                opacity: 0.9;
            }
            87.5% {
                transform: scale(1.1) rotate(1deg) skewX(-1deg);
                opacity: 1;
            }
        }
        
        /* Waterfall */
        .waterfall {
            position: absolute;
            width: 40px;
            background: linear-gradient(to bottom, rgba(135, 206, 235, 1), rgba(30, 144, 255, 0.9), rgba(0, 191, 255, 0.8), rgba(0, 255, 255, 0.6), transparent);
            animation: waterfallFlow 2s ease-in-out;
            box-shadow: 0 0 30px rgba(135, 206, 235, 0.8), 0 0 60px rgba(30, 144, 255, 0.6);
            filter: brightness(1.3) contrast(1.2);
        }
        
        @keyframes waterfallFlow {
            0% {
                transform: translateY(-100vh) scaleX(0.5);
                opacity: 0;
            }
            5% {
                opacity: 1;
                transform: translateY(-90vh) scaleX(1.2);
            }
            15% {
                transform: translateY(-70vh) scaleX(1);
                opacity: 1;
            }
            25% {
                transform: translateY(-50vh) scaleX(1.3);
                opacity: 1;
            }
            35% {
                transform: translateY(-30vh) scaleX(0.8);
                opacity: 1;
            }
            45% {
                transform: translateY(-10vh) scaleX(1.1);
                opacity: 1;
            }
            55% {
                transform: translateY(10vh) scaleX(1);
                opacity: 1;
            }
            65% {
                transform: translateY(30vh) scaleX(1.2);
                opacity: 1;
            }
            75% {
                transform: translateY(50vh) scaleX(0.9);
                opacity: 1;
            }
            85% {
                transform: translateY(70vh) scaleX(1.1);
                opacity: 1;
            }
            95% {
                transform: translateY(90vh) scaleX(1);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) scaleX(0.5);
                opacity: 0;
            }
        }
        
        
        /* Shooting star */
        .shooting-star {
            position: absolute;
            width: 8px;
            height: 8px;
            background: #ffffff;
            border-radius: 50%;
            box-shadow: 0 0 20px #ffffff, 0 0 40px #87ceeb, 0 0 60px #00ffff, 0 0 80px #ffffff;
            animation: shootingStar 1.5s ease-out;
            filter: brightness(2) contrast(1.5);
        }
        
        .shooting-star::before {
            content: '';
            position: absolute;
            top: 0;
            left: -60px;
            width: 60px;
            height: 3px;
            background: linear-gradient(to right, transparent, #ffffff, #87ceeb, #00ffff, #ffffff);
            transform-origin: right center;
            box-shadow: 0 0 10px #ffffff;
        }
        
        @keyframes shootingStar {
            0% {
                transform: translate(0, 0) scale(0) rotate(0deg);
                opacity: 0;
            }
            5% {
                transform: translate(0, 0) scale(1.5) rotate(45deg);
                opacity: 1;
            }
            20% {
                transform: translate(100px, 100px) scale(1) rotate(90deg);
                opacity: 1;
            }
            50% {
                transform: translate(300px, 300px) scale(0.8) rotate(180deg);
                opacity: 1;
            }
            80% {
                transform: translate(500px, 500px) scale(0.5) rotate(270deg);
                opacity: 0.8;
            }
            100% {
                transform: translate(600px, 600px) scale(0) rotate(360deg);
                opacity: 0;
            }
        }
        
        /* Aurora */
        .aurora {
            position: absolute;
            width: 60px;
            height: 30px;
            background: linear-gradient(45deg, 
                rgba(0, 255, 127, 0.8) 0%, 
                rgba(0, 191, 255, 0.8) 15%, 
                rgba(138, 43, 226, 0.8) 30%, 
                rgba(255, 20, 147, 0.8) 45%, 
                rgba(255, 255, 0, 0.8) 60%, 
                rgba(255, 0, 0, 0.8) 75%, 
                rgba(0, 255, 127, 0.8) 90%, 
                rgba(0, 191, 255, 0.8) 100%);
            border-radius: 50%;
            animation: auroraDance 3s ease-in-out;
            filter: blur(1px) brightness(1.5) saturate(1.5);
            box-shadow: 0 0 10px rgba(0, 255, 127, 0.5), 0 0 20px rgba(0, 191, 255, 0.4), 0 0 30px rgba(138, 43, 226, 0.3);
        }
        
        @keyframes auroraDance {
            0% {
                transform: scale(0) rotate(0deg) skewX(20deg);
                opacity: 0;
            }
            10% {
                transform: scale(1.5) rotate(30deg) skewX(10deg);
                opacity: 1;
            }
            25% {
                transform: scale(1) rotate(60deg) skewX(0deg);
                opacity: 1;
            }
            40% {
                transform: scale(1.8) rotate(90deg) skewX(-10deg);
                opacity: 1;
            }
            55% {
                transform: scale(1.2) rotate(120deg) skewX(5deg);
                opacity: 1;
            }
            70% {
                transform: scale(1.6) rotate(150deg) skewX(-5deg);
                opacity: 1;
            }
            85% {
                transform: scale(1) rotate(180deg) skewX(0deg);
                opacity: 1;
            }
            100% {
                transform: scale(0) rotate(210deg) skewX(-20deg);
                opacity: 0;
            }
        }
        
        /* Meteor shower */
        .meteor {
            position: absolute;
            width: 6px;
            height: 6px;
            background: #ffffff;
            border-radius: 50%;
            box-shadow: 0 0 15px #ffffff, 0 0 30px #ff0000, 0 0 45px #ff8000, 0 0 60px #ffff00;
            animation: meteorFall 1s ease-out;
            filter: brightness(2) contrast(1.5);
        }
        
        .meteor::before {
            content: '';
            position: absolute;
            top: 0;
            left: -40px;
            width: 40px;
            height: 2px;
            background: linear-gradient(to right, transparent, #ffffff, #ff0000, #ff8000, #ffff00, #ffffff);
            box-shadow: 0 0 8px #ffffff;
        }
        
        @keyframes meteorFall {
            0% {
                transform: translate(0, 0) scale(0) rotate(0deg);
                opacity: 0;
            }
            5% {
                transform: translate(0, 0) scale(1.5) rotate(30deg);
                opacity: 1;
            }
            20% {
                transform: translate(80px, 80px) scale(1) rotate(60deg);
                opacity: 1;
            }
            50% {
                transform: translate(200px, 200px) scale(0.8) rotate(120deg);
                opacity: 1;
            }
            80% {
                transform: translate(350px, 350px) scale(0.5) rotate(180deg);
                opacity: 0.8;
            }
            100% {
                transform: translate(400px, 400px) scale(0) rotate(240deg);
                opacity: 0;
            }
        }
        
        .nav-arrow:hover {
            background: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080);
            background-size: 300% 300%;
            animation: rainbow 0.5s ease infinite, navHoverPulse 0.6s ease-in-out infinite;
            transform: scale(1.3) rotate(5deg);
            border-width: 6px;
            box-shadow: 
                0 0 30px rgba(255, 0, 0, 0.8),
                0 0 60px rgba(255, 128, 0, 0.6),
                0 0 90px rgba(255, 255, 0, 0.4),
                0 0 120px rgba(0, 255, 255, 0.3),
                inset 0 0 30px rgba(255, 255, 255, 0.2);
            filter: brightness(1.3) saturate(1.5);
        }
        
        .nav-arrow:hover::after {
            width: 120px;
            height: 120px;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.6) 0%, rgba(255, 0, 255, 0.3) 50%, transparent 70%);
        }
        
        @keyframes navHoverPulse {
            0%, 100% {
                transform: scale(1.3) rotate(5deg);
            }
            50% {
                transform: scale(1.4) rotate(-5deg);
            }
        }
        
        .nav-arrow.prev {
            left: ${Math.random() * 80 + 10}vw;
            top: ${Math.random() * 80 + 10}vh;
            opacity: 1;
        }
        
        .nav-arrow.next {
            left: ${Math.random() * 80 + 10}vw;
            top: ${Math.random() * 80 + 10}vh;
            opacity: 1;
        }
        
        .nav-arrow.home {
            left: ${Math.random() * 80 + 10}vw;
            top: ${Math.random() * 80 + 10}vh;
            opacity: 1;
        }
        
        @media (max-width: 768px) {
            .holiday-date {
                font-size: 1.5rem;
            }
            
            .holiday-title {
                font-size: 2rem;
            }
            
            .holiday-description {
                font-size: 1rem;
            }
            
            .nav-arrow {
                width: 70px;
                height: 70px;
                font-size: 2rem;
                bottom: 1.5rem;
                border-width: 3px;
            }
            
            .nav-arrow:hover {
                transform: scale(1.2) rotate(3deg);
                border-width: 4px;
            }
            
            .nav-arrow.prev {
                left: ${Math.random() * 80 + 10}vw;
                top: ${Math.random() * 80 + 10}vh;
                opacity: 1;
            }
            
            .nav-arrow.next {
                left: ${Math.random() * 80 + 10}vw;
                top: ${Math.random() * 80 + 10}vh;
                opacity: 1;
            }
            
            .nav-arrow.home {
                left: ${Math.random() * 80 + 10}vw;
                top: ${Math.random() * 80 + 10}vh;
                opacity: 1;
            }
        }
    </style>
</head>
<body>
    <a href="${prevDate}.html" class="nav-arrow prev" title="Previous day" rel="prefetch prerender">‹</a>
    <a href="${nextDate}.html" class="nav-arrow next" title="Next day" rel="prefetch prerender">›</a>
    <a href="index.html" class="nav-arrow home" title="Home" rel="prefetch prerender">🏠</a>
    
    <div class="content">
        <h2 class="holiday-date">${holiday.Month} ${holiday.Day}</h2>
        <h1 class="greeting-text" id="greeting-text"></h1>
        <h1 class="holiday-title">${holiday.Greetings} ${holiday.Holiday} ${randomEmojis}</h1>
        <p class="holiday-description">${holiday.About}</p>
    </div>

    <script>
        // Greeting system
        const greetings = ${JSON.stringify(greetings.split("\n"))};
        
        function getGreetingText() {
            const urlParams = new URLSearchParams(window.location.search);
            const toParam = urlParams.get('to');
            
            if (toParam) {
                const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
                return randomGreeting + ' ' + toParam;
            }
            return null;
        }
        
        function initializeGreeting() {
            const greetingText = getGreetingText();
            const greetingElement = document.getElementById('greeting-text');
            
            if (greetingText && greetingElement) {
                greetingElement.textContent = greetingText;
                greetingElement.style.display = 'block';
            }
        }
        
        // Custom cursor system
        let customCursor;
        let cursorTrails = [];
        
        function createCustomCursor() {
            customCursor = document.createElement('div');
            customCursor.className = 'custom-cursor';
            document.body.appendChild(customCursor);
        }
        
        function updateCursorPosition(e) {
            if (customCursor) {
                customCursor.style.left = e.clientX + 'px';
                customCursor.style.top = e.clientY + 'px';
            }
            
            // Create cursor trail
            createCursorTrail(e.clientX, e.clientY);
        }
        
        function createCursorTrail(x, y) {
            const trail = document.createElement('div');
            trail.className = 'cursor-trail';
            trail.style.left = x + 'px';
            trail.style.top = y + 'px';
            document.body.appendChild(trail);
            
            // Remove trail after animation
            setTimeout(() => {
                if (trail.parentNode) {
                    trail.parentNode.removeChild(trail);
                }
            }, 800);
        }
        
        // Initialize custom cursor
        document.addEventListener('DOMContentLoaded', () => {
            createCustomCursor();
            document.addEventListener('mousemove', updateCursorPosition);
        });
        
        // Rainbow particle effect
        const colors = ['#ff0000', '#ff8000', '#ffff00', '#80ff00', '#00ff00', '#00ff80', '#00ffff', '#0080ff', '#0000ff', '#8000ff', '#ff00ff', '#ff0080'];
        
        function createParticle(x, y) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2500);
        }
        
        // Throttle mouse events for better performance
        let lastMouseTime = 0;
        const mouseThrottle = 100; // Only create particles every 100ms
        
        document.addEventListener('mousemove', (e) => {
            const now = Date.now();
            if (now - lastMouseTime < mouseThrottle) return;
            lastMouseTime = now;
            
            // Create fewer particles for better performance
            for (let i = 0; i < 4; i++) {
                setTimeout(() => {
                    const offsetX = (Math.random() - 0.5) * 40;
                    const offsetY = (Math.random() - 0.5) * 40;
                    createParticle(e.clientX + offsetX, e.clientY + offsetY);
                }, i * 50);
            }
        });
        
        // Dynamic boundary calculation
        function getViewportDimensions() {
            return {
                width: window.innerWidth,
                height: window.innerHeight
            };
        }
        
        function getTextDimensions(element) {
            // Create a temporary element to measure text dimensions
            const temp = element.cloneNode(true);
            temp.style.position = 'absolute';
            temp.style.visibility = 'hidden';
            temp.style.top = '-9999px';
            temp.style.left = '-9999px';
            temp.style.transform = 'none';
            temp.style.transition = 'none';
            document.body.appendChild(temp);
            
            const rect = temp.getBoundingClientRect();
            document.body.removeChild(temp);
            
            return {
                width: rect.width,
                height: rect.height
            };
        }
        
        function calculateSafeBoundaries(element) {
            const viewport = getViewportDimensions();
            const text = getTextDimensions(element);
            
            // Calculate safe movement boundaries
            // Ensure text never goes outside viewport
            const maxX = (viewport.width - text.width) / 2;
            const maxY = (viewport.height - text.height) / 2;
            
            // Convert to viewport units for responsive behavior
            const maxXVw = (maxX / viewport.width) * 100;
            const maxYVh = (maxY / viewport.height) * 100;
            
            return {
                maxX: Math.max(0, maxXVw - 5), // 5vw margin for safety
                maxY: Math.max(0, maxYVh - 5), // 5vh margin for safety
                minX: -Math.max(0, maxXVw - 5),
                minY: -Math.max(0, maxYVh - 5)
            };
        }
        
        function generateRandomPosition(element) {
            const boundaries = calculateSafeBoundaries(element);
            
            // Generate random position within safe boundaries
            const x = Math.random() * (boundaries.maxX - boundaries.minX) + boundaries.minX;
            const y = Math.random() * (boundaries.maxY - boundaries.minY) + boundaries.minY;
            const rotation = (Math.random() - 0.5) * 14; // -7deg to +7deg
            
            return { x, y, rotation };
        }
        
        function moveTextRandomly(element, baseDelay = 0) {
            const position = generateRandomPosition(element);
            const delay = Math.random() * 2000 + 1000 + baseDelay; // 1-3 seconds + base delay
            
            const timeoutId = setTimeout(() => {
                // For title and greeting, preserve any existing scale transform
                if (element.classList.contains('holiday-title') || element.classList.contains('greeting-text')) {
                    const currentTransform = element.style.transform;
                    const scaleMatch = currentTransform.match(/scale\([^)]*\)/);
                    const scale = scaleMatch ? scaleMatch[0] : '';
                    element.style.transform = \`translate3d(calc(-50% + \${position.x}vw), calc(-50% + \${position.y}vh), 0) rotate(\${position.rotation}deg) \${scale}\`;
                } else {
                    element.style.transform = \`translate3d(calc(-50% + \${position.x}vw), calc(-50% + \${position.y}vh), 0) rotate(\${position.rotation}deg)\`;
                }
                moveTextRandomly(element, 0); // Continue the cycle
            }, delay);
            
            // Store timeout ID for clearing
            if (element.classList.contains('holiday-date')) {
                dateMovement = timeoutId;
            } else if (element.classList.contains('holiday-title')) {
                titleMovement = timeoutId;
            } else if (element.classList.contains('greeting-text')) {
                greetingMovement = timeoutId;
            } else if (element.classList.contains('holiday-description')) {
                descriptionMovement = timeoutId;
            }
        }
        
        function setInitialRandomPosition(element) {
            // Set an immediate random position without delay
            const position = generateRandomPosition(element);
            // For title and greeting, preserve any existing scale transform
            if (element.classList.contains('holiday-title') || element.classList.contains('greeting-text')) {
                const currentTransform = element.style.transform;
                const scaleMatch = currentTransform.match(/scale\([^)]*\)/);
                const scale = scaleMatch ? scaleMatch[0] : '';
                element.style.transform = \`translate3d(calc(-50% + \${position.x}vw), calc(-50% + \${position.y}vh), 0) rotate(\${position.rotation}deg) \${scale}\`;
            } else {
                element.style.transform = \`translate3d(calc(-50% + \${position.x}vw), calc(-50% + \${position.y}vh), 0) rotate(\${position.rotation}deg)\`;
            }
        }
        
        // Global variables to store movement functions
        let titleMovement, descriptionMovement, dateMovement, greetingMovement, titleSizeAnimation, greetingSizeAnimation;
        
        function startTextMovement() {
            const title = document.querySelector('.holiday-title');
            const description = document.querySelector('.holiday-description');
            const date = document.querySelector('.holiday-date');
            const greeting = document.querySelector('.greeting-text');
            
            // Clear any existing movement
            if (titleMovement) clearTimeout(titleMovement);
            if (descriptionMovement) clearTimeout(descriptionMovement);
            if (dateMovement) clearTimeout(dateMovement);
            if (greetingMovement) clearTimeout(greetingMovement);
            if (titleSizeAnimation) clearTimeout(titleSizeAnimation);
            if (greetingSizeAnimation) clearTimeout(greetingSizeAnimation);
            
            if (date) {
                // Set immediate random position, then start continuous movement
                setInitialRandomPosition(date);
                moveTextRandomly(date, 0);
            }
            if (greeting && greeting.style.display !== 'none') {
                // Set immediate random position, then start continuous movement with slight delay
                setInitialRandomPosition(greeting);
                moveTextRandomly(greeting, 125); // Start greeting 125ms later
                // Start greeting size animation
                startTitleSizeAnimation(greeting, 'greetingSizeAnimation');
            }
            if (title) {
                // Set immediate random position, then start continuous movement with slight delay
                setInitialRandomPosition(title);
                moveTextRandomly(title, 250); // Start title 250ms later
                // Start title size animation
                startTitleSizeAnimation(title, 'titleSizeAnimation');
            }
            if (description) {
                // Set immediate random position, then start continuous movement with slight delay
                setInitialRandomPosition(description);
                moveTextRandomly(description, 500); // Start description 500ms later
            }
        }
        
        function startTitleSizeAnimation(element, animationVariable) {
            function animateElementSize() {
                // Generate random scale between 0.7 and 1.3 (70% to 130% of original size)
                const minScale = 0.7;
                const maxScale = 1.3;
                const randomScale = minScale + Math.random() * (maxScale - minScale);
                
                // Get current transform and preserve position/rotation while adding scale
                const currentTransform = element.style.transform;
                const baseTransform = currentTransform.replace(/scale\([^)]*\)/g, '').trim();
                
                // Apply the new scale transform
                element.style.transform = baseTransform + \` scale(\${randomScale})\`;
                
                // Schedule next size change with random delay (2-6 seconds)
                const nextDelay = 2000 + Math.random() * 4000;
                if (animationVariable === 'titleSizeAnimation') {
                    titleSizeAnimation = setTimeout(animateElementSize, nextDelay);
                } else if (animationVariable === 'greetingSizeAnimation') {
                    greetingSizeAnimation = setTimeout(animateElementSize, nextDelay);
                }
            }
            
            // Start the animation
            animateElementSize();
        }
        
        
        // Start randomized movement when page loads
        document.addEventListener('DOMContentLoaded', () => {
            initializeGreeting();
            startTextMovement();
        });
        
        // Also try to position immediately in case DOM is already loaded
        if (document.readyState === 'loading') {
            // DOM is still loading, wait for DOMContentLoaded
        } else {
            // DOM is already loaded, position immediately
            setTimeout(() => {
                startTextMovement();
            }, 10);
        }
        
        
        // Restart movement on window resize to recalculate boundaries
        let resizeTimeout;
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                startTextMovement();
            }, 100); // Debounce resize events
        });
        
        // Generate random colors for page transition
        function generateRandomColors() {
            const colors = [];
            const numColors = 8; // Number of colors in the gradient
            
            for (let i = 0; i < numColors; i++) {
                // Generate random HSL colors for vibrant, saturated colors
                const hue = Math.random() * 360; // 0-360 degrees
                const saturation = 70 + Math.random() * 30; // 70-100% saturation
                const lightness = 40 + Math.random() * 20; // 40-60% lightness
                colors.push('hsl(' + hue + ', ' + saturation + '%, ' + lightness + '%)');
            }
            
            return colors;
        }
        
        // Page transition animation
        function createPageTransition() {
            const transition = document.createElement('div');
            transition.className = 'page-transition';
            
            // Generate random colors for this transition
            const randomColors = generateRandomColors();
            const gradientString = 'linear-gradient(45deg, ' + randomColors.join(', ') + ')';
            transition.style.background = gradientString;
            
            // Add a subtle animation to the gradient
            transition.style.animation = 'pageTransition 0.8s ease-in-out, gradientShift 0.8s ease-in-out';
            
            document.body.appendChild(transition);
            
            // Remove transition element after animation
            setTimeout(() => {
                if (transition.parentNode) {
                    transition.parentNode.removeChild(transition);
                }
            }, 800);
        }
        
        // Phenomena system
        const phenomena = [
            'fire',
            'waterfall',
            'shooting-star',
            'aurora',
            'meteor'
        ];
        
        
        
        function createFire(x, y) {
            // Create fewer, more subtle fire elements
            for (let i = 0; i < 4; i++) {
                const fire = document.createElement('div');
                fire.className = 'phenomenon fire';
                // Randomize position around the center point each time
                fire.style.left = (x + (Math.random() - 0.5) * 200) + 'px';
                fire.style.top = (y + (Math.random() - 0.5) * 200) + 'px';
                fire.style.animationDelay = (Math.random() * 0.3) + 's';
                
                document.body.appendChild(fire);
                setTimeout(() => fire.remove(), 1200);
            }
        }
        
        function createWaterfall() {
            // Create fewer, more subtle waterfalls
            for (let i = 0; i < 3; i++) {
                const waterfall = document.createElement('div');
                waterfall.className = 'phenomenon waterfall';
                // Randomize horizontal position each time
                waterfall.style.left = Math.random() * (window.innerWidth - 50) + 'px';
                waterfall.style.top = '0px';
                waterfall.style.height = window.innerHeight + 'px';
                waterfall.style.animationDelay = (i * 0.3) + 's';
                
                document.body.appendChild(waterfall);
                setTimeout(() => waterfall.remove(), 1800);
            }
        }
        
        
        function createShootingStar() {
            // Create fewer, more subtle shooting stars
            for (let i = 0; i < 5; i++) {
                const star = document.createElement('div');
                star.className = 'phenomenon shooting-star';
                // Randomize starting position each time
                star.style.left = Math.random() * (window.innerWidth - 200) + 'px';
                star.style.top = Math.random() * (window.innerHeight - 200) + 'px';
                star.style.animationDelay = (i * 0.2) + 's';
                
                document.body.appendChild(star);
                setTimeout(() => star.remove(), 1200);
            }
        }
        
        function createAurora() {
            const aurora = document.createElement('div');
            aurora.className = 'phenomenon aurora';
            // Randomize position each time for variety
            aurora.style.left = Math.random() * (window.innerWidth - 60) + 'px';
            aurora.style.top = Math.random() * (window.innerHeight - 30) + 'px';
            
            document.body.appendChild(aurora);
            setTimeout(() => aurora.remove(), 2500);
        }
        
        function createMeteor() {
            // Create fewer, more subtle meteors
            for (let i = 0; i < 8; i++) {
                const meteor = document.createElement('div');
                meteor.className = 'phenomenon meteor';
                // Randomize starting position each time
                meteor.style.left = Math.random() * (window.innerWidth - 150) + 'px';
                meteor.style.top = Math.random() * (window.innerHeight - 150) + 'px';
                meteor.style.animationDelay = (i * 0.1) + 's';
                
                document.body.appendChild(meteor);
                setTimeout(() => meteor.remove(), 1000);
            }
        }
        
        function triggerRandomPhenomenon() {
            // Trigger 1-2 random phenomena for more subtle effect
            const numPhenomena = Math.floor(Math.random() * 2) + 1; // 1-2 phenomena
            const selectedPhenomena = [];
            
            // Select random phenomena
            for (let i = 0; i < numPhenomena; i++) {
                const phenomenon = phenomena[Math.floor(Math.random() * phenomena.length)];
                if (!selectedPhenomena.includes(phenomenon)) {
                    selectedPhenomena.push(phenomenon);
                }
            }
            
            // Trigger each selected phenomenon
            selectedPhenomena.forEach((phenomenon, index) => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                
                // Stagger the start times slightly
                setTimeout(() => {
                    switch (phenomenon) {
                        case 'fire':
                            createFire(x, y);
                            break;
                        case 'waterfall':
                            createWaterfall();
                            break;
                        case 'shooting-star':
                            createShootingStar();
                            break;
                        case 'aurora':
                            createAurora();
                            break;
                        case 'meteor':
                            createMeteor();
                            break;
                    }
                }, index * 300); // 300ms delay between each phenomenon
            });
        }
        
        // Start phenomena system
        function startPhenomenaSystem() {
            // Trigger first phenomenon after 3 seconds
            setTimeout(() => {
                triggerRandomPhenomenon();
                // Schedule next phenomenon with random timing
                scheduleNextPhenomenon();
            }, 3000);
        }
        
        // Schedule next phenomenon with random timing between 5-15 seconds
        function scheduleNextPhenomenon() {
            const randomDelay = Math.random() * 10000 + 5000; // 5-15 seconds
            setTimeout(() => {
                triggerRandomPhenomenon();
                scheduleNextPhenomenon(); // Schedule the next one
            }, randomDelay);
        }
        
        // Add transition to navigation arrows
        document.addEventListener('DOMContentLoaded', () => {
            // Add CSS for gradient animation
            const style = document.createElement('style');
            style.textContent = 
                '@keyframes gradientShift {' +
                '    0% { background-position: 0% 50%; }' +
                '    50% { background-position: 100% 50%; }' +
                '    100% { background-position: 0% 50%; }' +
                '}';
            document.head.appendChild(style);
            
            // Start phenomena system
            startPhenomenaSystem();
            
            const navArrows = document.querySelectorAll('.nav-arrow');
            navArrows.forEach(arrow => {
                arrow.addEventListener('click', (e) => {
                    e.preventDefault();
                    const href = arrow.getAttribute('href');
                    
                    // Create transition animation
                    createPageTransition();
                    
                    // Navigate after a short delay to show the transition
                    setTimeout(() => {
                        window.location.href = href;
                    }, 400);
                });
            });
        });
    </script>
</body>
</html>`;
}

// Convert month name to number
function getMonthNumber(monthName) {
  const months = {
    "January": "01",
    "February": "02",
    "March": "03",
    "April": "04",
    "May": "05",
    "June": "06",
    "July": "07",
    "August": "08",
    "September": "09",
    "October": "10",
    "November": "11",
    "December": "12",
  };
  return months[monthName] || "01";
}

// Calculate previous and next dates with wraparound
function getNavigationDates(month, day) {
  const monthNum = parseInt(getMonthNumber(month));
  const dayNum = parseInt(day);

  // Days in each month (including leap year for February)
  const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  // Calculate previous date
  let prevMonth = monthNum;
  let prevDay = dayNum - 1;

  if (prevDay < 1) {
    prevMonth = monthNum - 1;
    if (prevMonth < 1) {
      prevMonth = 12; // December
    }
    prevDay = daysInMonth[prevMonth - 1];
  }

  // Calculate next date
  let nextMonth = monthNum;
  let nextDay = dayNum + 1;

  if (nextDay > daysInMonth[monthNum - 1]) {
    nextMonth = monthNum + 1;
    if (nextMonth > 12) {
      nextMonth = 1; // January
    }
    nextDay = 1;
  }

  const prevDate = `${prevMonth.toString().padStart(2, "0")}-${
    prevDay.toString().padStart(2, "0")
  }`;
  const nextDate = `${nextMonth.toString().padStart(2, "0")}-${
    nextDay.toString().padStart(2, "0")
  }`;

  return { prevDate, nextDate };
}

// Generate index.html with client-side random background and list of all days
function generateIndexHTML(holidays) {
  // Generate list of all days
  const dayLinks = holidays.map((holiday) => {
    const monthNum = getMonthNumber(holiday.Month);
    const dayNum = holiday.Day.padStart(2, "0");
    const filename = `${monthNum}-${dayNum}.html`;
    const dateDisplay = `${holiday.Month} ${holiday.Day}`;
    const randomEmojis = generateRandomEmojis();

    return `<li><a href="${filename}" rel="prefetch prerender">${dateDisplay} - ${holiday.Greetings} ${holiday.Holiday} ${randomEmojis}</a></li>`;
  }).join("\n        ");

  // Create holidays data for JavaScript
  const holidaysData = holidays.map((holiday) => {
    const monthNum = getMonthNumber(holiday.Month);
    const dayNum = holiday.Day.padStart(2, "0");
    return {
      month: holiday.Month,
      day: holiday.Day,
      holiday: holiday.Holiday,
      imagePath: `img/${monthNum}-${dayNum}.png`,
    };
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>World Donkey Day - All Holidays</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            background-repeat: repeat;
            background-position: center;
            font-family: 'Comic Sans MS', 'Times New Roman', cursive, sans-serif;
            padding: 2rem;
            transition: background-image 0.5s ease-in-out;
        }
        
        .days-list {
            list-style: none;
            max-width: 800px;
            margin: 0 auto;
        }
        
        .days-list li {
            margin-bottom: 0.5rem;
        }
        
        .days-list a {
            text-decoration: none;
            font-size: 1rem;
            line-height: 1.4;
            overflow-wrap: anywhere;
            background: linear-gradient(45deg, #ff0000, #ff8000, #ffff00, #80ff00, #00ff00, #00ff80, #00ffff, #0080ff, #0000ff, #8000ff, #ff00ff, #ff0080);
            background-size: 300% 300%;
            animation: rainbow 6s ease infinite;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            color: transparent;
            background-clip: text;
            will-change: background-position;
        }
        
        .days-list a:hover {
            text-decoration: underline;
        }
        
        @keyframes rainbow {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
        }
        
        .particle {
            position: fixed;
            width: 16px;
            height: 16px;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            animation: particleFloat 2.5s ease-out forwards;
            box-shadow: 0 0 15px currentColor;
            filter: brightness(1.3) saturate(1.5);
            will-change: transform, opacity;
        }
        
        @keyframes particleFloat {
            0% {
                opacity: 1;
                transform: translate3d(0, 0, 0) scale(1.2);
            }
            100% {
                opacity: 0;
                transform: translate3d(0, -80px, 0) scale(0.3);
            }
        }
        
        /* Phenomena animations */
        .phenomenon {
            position: fixed;
            pointer-events: none;
            z-index: 5000;
        }
        
        
        
        /* Fire */
        .fire {
            position: absolute;
            width: 80px;
            height: 120px;
            background: radial-gradient(ellipse at center bottom, #ff0000 0%, #ff4500 20%, #ff6500 40%, #ff8500 60%, #ffff00 80%, transparent 100%);
            border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
            animation: fireFlicker 0.8s ease-in-out infinite;
            box-shadow: 0 0 50px #ff0000, 0 0 100px #ff4500, 0 0 150px #ff6500;
            filter: brightness(1.5) contrast(1.3);
        }
        
        @keyframes fireFlicker {
            0%, 100% {
                transform: scale(1) rotate(-5deg) skewX(2deg);
                opacity: 1;
            }
            12.5% {
                transform: scale(1.3) rotate(3deg) skewX(-1deg);
                opacity: 1;
            }
            25% {
                transform: scale(0.8) rotate(-2deg) skewX(3deg);
                opacity: 0.9;
            }
            37.5% {
                transform: scale(1.2) rotate(4deg) skewX(-2deg);
                opacity: 1;
            }
            50% {
                transform: scale(0.9) rotate(-3deg) skewX(1deg);
                opacity: 0.95;
            }
            62.5% {
                transform: scale(1.4) rotate(2deg) skewX(-3deg);
                opacity: 1;
            }
            75% {
                transform: scale(0.7) rotate(-4deg) skewX(2deg);
                opacity: 0.9;
            }
            87.5% {
                transform: scale(1.1) rotate(1deg) skewX(-1deg);
                opacity: 1;
            }
        }
        
        /* Waterfall */
        .waterfall {
            position: absolute;
            width: 40px;
            background: linear-gradient(to bottom, rgba(135, 206, 235, 1), rgba(30, 144, 255, 0.9), rgba(0, 191, 255, 0.8), rgba(0, 255, 255, 0.6), transparent);
            animation: waterfallFlow 2s ease-in-out;
            box-shadow: 0 0 30px rgba(135, 206, 235, 0.8), 0 0 60px rgba(30, 144, 255, 0.6);
            filter: brightness(1.3) contrast(1.2);
        }
        
        @keyframes waterfallFlow {
            0% {
                transform: translateY(-100vh) scaleX(0.5);
                opacity: 0;
            }
            5% {
                opacity: 1;
                transform: translateY(-90vh) scaleX(1.2);
            }
            15% {
                transform: translateY(-70vh) scaleX(1);
                opacity: 1;
            }
            25% {
                transform: translateY(-50vh) scaleX(1.3);
                opacity: 1;
            }
            35% {
                transform: translateY(-30vh) scaleX(0.8);
                opacity: 1;
            }
            45% {
                transform: translateY(-10vh) scaleX(1.1);
                opacity: 1;
            }
            55% {
                transform: translateY(10vh) scaleX(1);
                opacity: 1;
            }
            65% {
                transform: translateY(30vh) scaleX(1.2);
                opacity: 1;
            }
            75% {
                transform: translateY(50vh) scaleX(0.9);
                opacity: 1;
            }
            85% {
                transform: translateY(70vh) scaleX(1.1);
                opacity: 1;
            }
            95% {
                transform: translateY(90vh) scaleX(1);
                opacity: 1;
            }
            100% {
                transform: translateY(100vh) scaleX(0.5);
                opacity: 0;
            }
        }
        
        
        /* Shooting star */
        .shooting-star {
            position: absolute;
            width: 8px;
            height: 8px;
            background: #ffffff;
            border-radius: 50%;
            box-shadow: 0 0 20px #ffffff, 0 0 40px #87ceeb, 0 0 60px #00ffff, 0 0 80px #ffffff;
            animation: shootingStar 1.5s ease-out;
            filter: brightness(2) contrast(1.5);
        }
        
        .shooting-star::before {
            content: '';
            position: absolute;
            top: 0;
            left: -60px;
            width: 60px;
            height: 3px;
            background: linear-gradient(to right, transparent, #ffffff, #87ceeb, #00ffff, #ffffff);
            transform-origin: right center;
            box-shadow: 0 0 10px #ffffff;
        }
        
        @keyframes shootingStar {
            0% {
                transform: translate(0, 0) scale(0) rotate(0deg);
                opacity: 0;
            }
            5% {
                transform: translate(0, 0) scale(1.5) rotate(45deg);
                opacity: 1;
            }
            20% {
                transform: translate(100px, 100px) scale(1) rotate(90deg);
                opacity: 1;
            }
            50% {
                transform: translate(300px, 300px) scale(0.8) rotate(180deg);
                opacity: 1;
            }
            80% {
                transform: translate(500px, 500px) scale(0.5) rotate(270deg);
                opacity: 0.8;
            }
            100% {
                transform: translate(600px, 600px) scale(0) rotate(360deg);
                opacity: 0;
            }
        }
        
        /* Aurora */
        .aurora {
            position: absolute;
            width: 60px;
            height: 30px;
            background: linear-gradient(45deg, 
                rgba(0, 255, 127, 0.8) 0%, 
                rgba(0, 191, 255, 0.8) 15%, 
                rgba(138, 43, 226, 0.8) 30%, 
                rgba(255, 20, 147, 0.8) 45%, 
                rgba(255, 255, 0, 0.8) 60%, 
                rgba(255, 0, 0, 0.8) 75%, 
                rgba(0, 255, 127, 0.8) 90%, 
                rgba(0, 191, 255, 0.8) 100%);
            border-radius: 50%;
            animation: auroraDance 3s ease-in-out;
            filter: blur(1px) brightness(1.5) saturate(1.5);
            box-shadow: 0 0 10px rgba(0, 255, 127, 0.5), 0 0 20px rgba(0, 191, 255, 0.4), 0 0 30px rgba(138, 43, 226, 0.3);
        }
        
        @keyframes auroraDance {
            0% {
                transform: scale(0) rotate(0deg) skewX(20deg);
                opacity: 0;
            }
            10% {
                transform: scale(1.5) rotate(30deg) skewX(10deg);
                opacity: 1;
            }
            25% {
                transform: scale(1) rotate(60deg) skewX(0deg);
                opacity: 1;
            }
            40% {
                transform: scale(1.8) rotate(90deg) skewX(-10deg);
                opacity: 1;
            }
            55% {
                transform: scale(1.2) rotate(120deg) skewX(5deg);
                opacity: 1;
            }
            70% {
                transform: scale(1.6) rotate(150deg) skewX(-5deg);
                opacity: 1;
            }
            85% {
                transform: scale(1) rotate(180deg) skewX(0deg);
                opacity: 1;
            }
            100% {
                transform: scale(0) rotate(210deg) skewX(-20deg);
                opacity: 0;
            }
        }
        
        /* Meteor shower */
        .meteor {
            position: absolute;
            width: 6px;
            height: 6px;
            background: #ffffff;
            border-radius: 50%;
            box-shadow: 0 0 15px #ffffff, 0 0 30px #ff0000, 0 0 45px #ff8000, 0 0 60px #ffff00;
            animation: meteorFall 1s ease-out;
            filter: brightness(2) contrast(1.5);
        }
        
        .meteor::before {
            content: '';
            position: absolute;
            top: 0;
            left: -40px;
            width: 40px;
            height: 2px;
            background: linear-gradient(to right, transparent, #ffffff, #ff0000, #ff8000, #ffff00, #ffffff);
            box-shadow: 0 0 8px #ffffff;
        }
        
        @keyframes meteorFall {
            0% {
                transform: translate(0, 0) scale(0) rotate(0deg);
                opacity: 0;
            }
            5% {
                transform: translate(0, 0) scale(1.5) rotate(30deg);
                opacity: 1;
            }
            20% {
                transform: translate(80px, 80px) scale(1) rotate(60deg);
                opacity: 1;
            }
            50% {
                transform: translate(200px, 200px) scale(0.8) rotate(120deg);
                opacity: 1;
            }
            80% {
                transform: translate(350px, 350px) scale(0.5) rotate(180deg);
                opacity: 0.8;
            }
            100% {
                transform: translate(400px, 400px) scale(0) rotate(240deg);
                opacity: 0;
            }
        }
    </style>
</head>
<body>
    <ul class="days-list">
        ${dayLinks}
    </ul>

    <script>
        // Holidays data
        const holidays = ${JSON.stringify(holidaysData)};
        
        function setRandomBackground() {
            // Select a random holiday
            const randomIndex = Math.floor(Math.random() * holidays.length);
            const randomHoliday = holidays[randomIndex];
            
            // Set the background image
            document.body.style.backgroundImage = \`url('\${randomHoliday.imagePath}')\`;
        }
        
        // Rainbow particle effect
        const colors = ['#ff0000', '#ff8000', '#ffff00', '#80ff00', '#00ff00', '#00ff80', '#00ffff', '#0080ff', '#0000ff', '#8000ff', '#ff00ff', '#ff0080'];
        
        function createParticle(x, y) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = x + 'px';
            particle.style.top = y + 'px';
            particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            document.body.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2500);
        }
        
        // Throttle mouse events for better performance
        let lastMouseTime = 0;
        const mouseThrottle = 100; // Only create particles every 100ms
        
        document.addEventListener('mousemove', (e) => {
            const now = Date.now();
            if (now - lastMouseTime < mouseThrottle) return;
            lastMouseTime = now;
            
            // Create fewer particles for better performance
            for (let i = 0; i < 4; i++) {
                setTimeout(() => {
                    const offsetX = (Math.random() - 0.5) * 40;
                    const offsetY = (Math.random() - 0.5) * 40;
                    createParticle(e.clientX + offsetX, e.clientY + offsetY);
                }, i * 50);
            }
        });
        
        // Phenomena system
        const phenomena = [
            'fire',
            'waterfall',
            'shooting-star',
            'aurora',
            'meteor'
        ];
        
        
        
        function createFire(x, y) {
            // Create fewer, more subtle fire elements
            for (let i = 0; i < 4; i++) {
                const fire = document.createElement('div');
                fire.className = 'phenomenon fire';
                // Randomize position around the center point each time
                fire.style.left = (x + (Math.random() - 0.5) * 200) + 'px';
                fire.style.top = (y + (Math.random() - 0.5) * 200) + 'px';
                fire.style.animationDelay = (Math.random() * 0.3) + 's';
                
                document.body.appendChild(fire);
                setTimeout(() => fire.remove(), 1200);
            }
        }
        
        function createWaterfall() {
            // Create fewer, more subtle waterfalls
            for (let i = 0; i < 3; i++) {
                const waterfall = document.createElement('div');
                waterfall.className = 'phenomenon waterfall';
                // Randomize horizontal position each time
                waterfall.style.left = Math.random() * (window.innerWidth - 50) + 'px';
                waterfall.style.top = '0px';
                waterfall.style.height = window.innerHeight + 'px';
                waterfall.style.animationDelay = (i * 0.3) + 's';
                
                document.body.appendChild(waterfall);
                setTimeout(() => waterfall.remove(), 1800);
            }
        }
        
        
        function createShootingStar() {
            // Create fewer, more subtle shooting stars
            for (let i = 0; i < 5; i++) {
                const star = document.createElement('div');
                star.className = 'phenomenon shooting-star';
                // Randomize starting position each time
                star.style.left = Math.random() * (window.innerWidth - 200) + 'px';
                star.style.top = Math.random() * (window.innerHeight - 200) + 'px';
                star.style.animationDelay = (i * 0.2) + 's';
                
                document.body.appendChild(star);
                setTimeout(() => star.remove(), 1200);
            }
        }
        
        function createAurora() {
            const aurora = document.createElement('div');
            aurora.className = 'phenomenon aurora';
            // Randomize position each time for variety
            aurora.style.left = Math.random() * (window.innerWidth - 60) + 'px';
            aurora.style.top = Math.random() * (window.innerHeight - 30) + 'px';
            
            document.body.appendChild(aurora);
            setTimeout(() => aurora.remove(), 2500);
        }
        
        function createMeteor() {
            // Create fewer, more subtle meteors
            for (let i = 0; i < 8; i++) {
                const meteor = document.createElement('div');
                meteor.className = 'phenomenon meteor';
                // Randomize starting position each time
                meteor.style.left = Math.random() * (window.innerWidth - 150) + 'px';
                meteor.style.top = Math.random() * (window.innerHeight - 150) + 'px';
                meteor.style.animationDelay = (i * 0.1) + 's';
                
                document.body.appendChild(meteor);
                setTimeout(() => meteor.remove(), 1000);
            }
        }
        
        function triggerRandomPhenomenon() {
            // Trigger 1-2 random phenomena for more subtle effect
            const numPhenomena = Math.floor(Math.random() * 2) + 1; // 1-2 phenomena
            const selectedPhenomena = [];
            
            // Select random phenomena
            for (let i = 0; i < numPhenomena; i++) {
                const phenomenon = phenomena[Math.floor(Math.random() * phenomena.length)];
                if (!selectedPhenomena.includes(phenomenon)) {
                    selectedPhenomena.push(phenomenon);
                }
            }
            
            // Trigger each selected phenomenon
            selectedPhenomena.forEach((phenomenon, index) => {
                const x = Math.random() * window.innerWidth;
                const y = Math.random() * window.innerHeight;
                
                // Stagger the start times slightly
                setTimeout(() => {
                    switch (phenomenon) {
                        case 'fire':
                            createFire(x, y);
                            break;
                        case 'waterfall':
                            createWaterfall();
                            break;
                        case 'shooting-star':
                            createShootingStar();
                            break;
                        case 'aurora':
                            createAurora();
                            break;
                        case 'meteor':
                            createMeteor();
                            break;
                    }
                }, index * 300); // 300ms delay between each phenomenon
            });
        }
        
        // Start phenomena system
        function startPhenomenaSystem() {
            // Trigger first phenomenon after 3 seconds
            setTimeout(() => {
                triggerRandomPhenomenon();
                // Schedule next phenomenon with random timing
                scheduleNextPhenomenon();
            }, 3000);
        }
        
        // Schedule next phenomenon with random timing between 5-15 seconds
        function scheduleNextPhenomenon() {
            const randomDelay = Math.random() * 10000 + 5000; // 5-15 seconds
            setTimeout(() => {
                triggerRandomPhenomenon();
                scheduleNextPhenomenon(); // Schedule the next one
            }, randomDelay);
        }
        
        // Set random background on page load
        document.addEventListener('DOMContentLoaded', () => {
            setRandomBackground();
            startPhenomenaSystem();
        });
    </script>
</body>
</html>`;
}

// Main build function
function build() {
  console.log("Reading CSV data...");
  const holidays = readCSV("data.csv");

  console.log(`Found ${holidays.length} holidays`);

  // Ensure web directory exists
  const webDir = "../web";
  if (!fs.existsSync(webDir)) {
    fs.mkdirSync(webDir, { recursive: true });
  }

  // Generate HTML files for each holiday
  holidays.forEach((holiday, index) => {
    const monthNum = getMonthNumber(holiday.Month);
    const dayNum = holiday.Day.padStart(2, "0");
    const filename = `${monthNum}-${dayNum}.html`;
    const filepath = path.join(webDir, filename);

    // Calculate navigation dates
    const { prevDate, nextDate } = getNavigationDates(
      holiday.Month,
      holiday.Day,
    );

    const html = generateHTML(holiday, prevDate, nextDate);
    fs.writeFileSync(filepath, html);

    console.log(`Generated: ${filename} - ${holiday.Holiday}`);
  });

  // Generate index.html
  console.log("Generating index.html...");
  const indexHTML = generateIndexHTML(holidays);
  const indexPath = path.join(webDir, "index.html");
  fs.writeFileSync(indexPath, indexHTML);
  console.log("Generated: index.html");

  console.log(
    `\nBuild complete! Generated ${holidays.length} HTML files and index.html in the web directory.`,
  );
}

// Run the build
build();
