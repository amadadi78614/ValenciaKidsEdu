import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface PhonicsGameProps {
  grade: string;
}

const phonicsData = {
  R: ["A", "B", "C", "D", "E"],
  1: ["F", "G", "H", "I", "J", "K"],
  2: ["L", "M", "N", "O", "P", "Q"],
  3: ["R", "S", "T", "U", "V", "W", "X", "Y", "Z"],
};

export default function PhonicsGame({ grade }: PhonicsGameProps) {
  const [currentLetter, setCurrentLetter] = useState(0);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);

  const letters = phonicsData[grade as keyof typeof phonicsData] || [];

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setCurrentLetter(0);
  };

  const playSound = (letter: string) => {
    // In a real implementation, this would play the phonetic sound
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(letter);
      speechSynthesis.speak(utterance);
    }
    setScore(score + 1);
    if (currentLetter < letters.length - 1) {
      setCurrentLetter(currentLetter + 1);
    } else {
      // Game completed
      setTimeout(() => {
        setGameStarted(false);
        alert(`Great job! You completed all letters with a score of ${score + 1}!`);
      }, 1000);
    }
  };

  if (!gameStarted) {
    return (
      <Card className="bg-primary/10 cursor-pointer hover:bg-primary/20 transition-colors" data-testid="phonics-game">
        <CardContent className="p-4 text-center">
          <h4 className="font-semibold mb-2">🔤 Phonics Game</h4>
          <p className="text-sm text-muted-foreground mb-3">Learn letter sounds</p>
          <Button onClick={startGame} size="sm" data-testid="start-phonics-game">
            Start Game
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-primary/10" data-testid="phonics-game-active">
      <CardContent className="p-4 text-center">
        <h4 className="font-semibold mb-2">🔤 Phonics Game</h4>
        <div className="text-4xl font-bold text-primary mb-4" data-testid="current-letter">
          {letters[currentLetter]}
        </div>
        <p className="text-sm text-muted-foreground mb-3">
          Score: <span data-testid="phonics-score">{score}</span>
        </p>
        <Button 
          onClick={() => playSound(letters[currentLetter])} 
          size="sm"
          data-testid="play-sound-button"
        >
          🔊 Play Sound
        </Button>
      </CardContent>
    </Card>
  );
}
