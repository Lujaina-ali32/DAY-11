import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import './App.css'

const cardColors = [
  "#FF6B6B",
  "#FFD93D",
  "#6BCB77",
  "#4D96FF",
  "#845EC2",
  "#FF9671",
  "#2C73D2",
  "#FF70A6"
];

function App() {
  const [gameStarted, setGameStarted] = useState(false);
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [moves, setMoves] = useState(0);

  const shuffleCards = () => [...cardColors, ...cardColors].sort(() => Math.random() - 0.5);

  const startGame = () => {
    const shuffled = shuffleCards().map((color, index) => ({
      id: index,
      color,
      flipped: false,
      matched: false
    }));
    setCards(shuffled);
    setFlippedCards([]);
    setMoves(0);
    setGameStarted(true);
  };

  const handleFlip = (id) => {
    const newCards = [...cards];
    const card = newCards.find((c) => c.id === id);
    if (card.flipped || card.matched || flippedCards.length === 2) return;

    card.flipped = true;
    setCards(newCards);
    setFlippedCards([...flippedCards, card]);
  };

  useEffect(() => {
    if (flippedCards.length === 2) {
      setMoves(prev => prev + 1);
      const [first, second] = flippedCards;
      if (first.color === second.color) {
        const newCards = cards.map(c => c.color === first.color ? { ...c, matched: true } : c);
        setCards(newCards);
        setFlippedCards([]);
      } else {
        setTimeout(() => {
          const newCards = cards.map(c => c.flipped && !c.matched ? { ...c, flipped: false } : c);
          setCards(newCards);
          setFlippedCards([]);
        }, 800);
      }
    }

    if (cards.length && cards.every(c => c.matched)) {
      setTimeout(() => {
        Swal.fire({
          title: '🎉 You Won! 🎉',
          text: `Moves Taken: ${moves}`,
          icon: 'success',
          confirmButtonColor: '#4A3267',
        });
      }, 500);
    }
  }, [flippedCards, cards, moves]);

  const resetGame = () => {
    setGameStarted(false);
    setCards([]);
    setFlippedCards([]);
    setMoves(0);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#F3D9E5] to-[#C6BADE] p-4">
      
      {!gameStarted ? (
        <div className="flex flex-col items-center space-y-6">
         
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#4A3267] via-[#DE638A] to-[#F7B9C4] drop-shadow-lg text-center animate-pulse">
            🎴 Memory Card Game 🎴
          </h1>

         
          <div className="text-3xl sm:text-4xl animate-bounce flex space-x-3">
            <span>🃏</span>
            <span>🎨</span>
            <span>🧠</span>
          </div>

          <button
            onClick={startGame}
            className="px-10 py-4 text-lg sm:text-xl bg-[#DE638A] text-white rounded-full font-bold hover:bg-[#4A3267] transition-transform transform hover:scale-110 shadow-lg"
          >
            Start Game
          </button>
        </div>
      ) : (
        <>
          <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-[#4A3267] text-center">
            Moves: {moves}
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 w-full max-w-4xl">
            {cards.map((card) => (
              <div
                key={card.id}
                onClick={() => handleFlip(card.id)}
                className={`w-full h-28 sm:h-32 md:h-36 rounded-lg cursor-pointer shadow-md transform transition duration-500
                  ${card.flipped || card.matched ? "scale-105 rotate-3" : "scale-100"}
                  hover:scale-110 hover:-translate-y-1`}
                style={{ backgroundColor: card.flipped || card.matched ? card.color : "#C6BADE" }}
              >
                <div className="w-full h-full flex items-center justify-center text-white font-bold text-2xl sm:text-3xl transition-all duration-500">
                  {card.flipped || card.matched ? "🎨" : ""}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={resetGame}
            className="mt-6 px-6 py-2 text-lg sm:text-xl bg-[#DE638A] text-white rounded-lg font-semibold hover:bg-[#4A3267] transition-colors shadow-lg"
          >
            Restart
          </button>
        </>
      )}
    </div>
  );
}

export default App;