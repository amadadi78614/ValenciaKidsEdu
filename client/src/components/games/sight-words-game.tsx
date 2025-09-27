import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface SightWordsGameProps {
  grade: string;
}

const sightWords = {
  R: ["I", "am", "the", "see", "go"],
  1: ["and", "can", "you", "like", "look", "we"],
  2: ["said", "have", "they", "where", "what", "when"],
  3: ["because", "before", "after", "around", "again", "always"],
};

export default function SightWordsGame({ grade }: SightWordsGameProps) {
  const [currentWord, setCurrentWord] = useState(0);
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [userInput, setUserInput] = useState("");

  const words = sightWords[grade as keyof typeof sightWords] || [];

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setCurrentWord(0);
    setUserInput("");
  };

  const checkAnswer = () => {
    if (userInput.toLowerCase() === words[currentWord].toLowerCase()) {
      setScore(score + 1);
      if (currentWord < words.length - 1) {
        setCurrentWord(currentWord + 1);
        setUserInput("");
      } else {
        setTimeout(() => {
          setGameStarted(false);
          alert(`Excellent! You recognized all words with a score of ${score + 1}!`);
        }, 1000);
      }
    } else {
      alert("Try again!");
      setUserInput("");
    }
  };

  if (!gameStarted) {
    return (
      <Card className="bg-primary/10 cursor-pointer hover:bg-primary/20 transition-colors" data-testid="sight-words-game">
        <CardContent className="p-4 text-center">
          <h4 className="font-semibold mb-2">👁️ Sight Words</h4>
          <p className="text-sm text-muted-foreground mb-3">Recognize common words</p>
          <Button onClick={startGame} size="sm" data-testid="start-sight-words-game">
            Start Game
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-primary/10" data-testid="sight-words-game-active">
      <CardContent className="p-4 text-center">
        <h4 className="font-semibold mb-2">👁️ Sight Words</h4>
        <div className="text-2xl font-bold text-primary mb-4" data-testid="current-word">
          {words[currentWord]}
        </div>
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          className="w-full p-2 border rounded mb-3 text-center"
          placeholder="Type the word"
          data-testid="word-input"
        />
        <p className="text-sm text-muted-foreground mb-3">
          Score: <span data-testid="sight-words-score">{score}</span>
        </p>
        <Button onClick={checkAnswer} size="sm" data-testid="check-answer-button">
          Check Answer
        </Button>
      </CardContent>
    </Card>
  );
}
