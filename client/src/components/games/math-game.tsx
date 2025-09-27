import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface MathGameProps {
  grade: string;
}

export default function MathGame({ grade }: MathGameProps) {
  const [currentProblem, setCurrentProblem] = useState({ num1: 0, num2: 0, answer: 0 });
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [problemCount, setProblemCount] = useState(0);

  const generateProblem = () => {
    let num1, num2, answer;
    
    switch (grade) {
      case "R":
        num1 = Math.floor(Math.random() * 5) + 1;
        num2 = Math.floor(Math.random() * 5) + 1;
        answer = num1 + num2;
        break;
      case "1":
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        answer = num1 + num2;
        break;
      case "2":
        num1 = Math.floor(Math.random() * 12) + 1;
        num2 = Math.floor(Math.random() * 12) + 1;
        answer = Math.random() > 0.5 ? num1 + num2 : Math.max(num1, num2) - Math.min(num1, num2);
        break;
      default:
        num1 = Math.floor(Math.random() * 15) + 1;
        num2 = Math.floor(Math.random() * 15) + 1;
        answer = Math.random() > 0.3 ? num1 + num2 : num1 * num2;
        break;
    }
    
    setCurrentProblem({ num1, num2, answer });
  };

  const startGame = () => {
    setGameStarted(true);
    setScore(0);
    setProblemCount(0);
    setUserAnswer("");
    generateProblem();
  };

  const checkAnswer = () => {
    if (parseInt(userAnswer) === currentProblem.answer) {
      setScore(score + 1);
    }
    
    if (problemCount < 9) {
      setProblemCount(problemCount + 1);
      setUserAnswer("");
      generateProblem();
    } else {
      setTimeout(() => {
        setGameStarted(false);
        alert(`Great work! You scored ${score + (parseInt(userAnswer) === currentProblem.answer ? 1 : 0)} out of 10!`);
      }, 1000);
    }
  };

  const getOperator = () => {
    if (grade === "R" || grade === "1") return "+";
    if (grade === "2") return currentProblem.answer === currentProblem.num1 + currentProblem.num2 ? "+" : "-";
    return currentProblem.answer === currentProblem.num1 + currentProblem.num2 ? "+" : "×";
  };

  if (!gameStarted) {
    return (
      <Card className="bg-accent/10 cursor-pointer hover:bg-accent/20 transition-colors" data-testid="math-game">
        <CardContent className="p-4 text-center">
          <h4 className="font-semibold mb-2">➕ Math Challenge</h4>
          <p className="text-sm text-muted-foreground mb-3">Solve math problems</p>
          <Button onClick={startGame} size="sm" data-testid="start-math-game">
            Start Game
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-accent/10" data-testid="math-game-active">
      <CardContent className="p-4 text-center">
        <h4 className="font-semibold mb-2">➕ Math Challenge</h4>
        <div className="text-xl font-bold text-accent mb-4" data-testid="math-problem">
          {currentProblem.num1} {getOperator()} {currentProblem.num2} = ?
        </div>
        <input
          type="number"
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          className="w-full p-2 border rounded mb-3 text-center"
          placeholder="Your answer"
          data-testid="math-input"
        />
        <p className="text-sm text-muted-foreground mb-3">
          Problem: {problemCount + 1}/10 | Score: <span data-testid="math-score">{score}</span>
        </p>
        <Button onClick={checkAnswer} size="sm" data-testid="submit-answer-button">
          Submit Answer
        </Button>
      </CardContent>
    </Card>
  );
}
