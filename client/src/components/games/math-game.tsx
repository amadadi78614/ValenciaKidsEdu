import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface MathGameProps {
  grade: string;
}

export default function MathGame({ grade }: MathGameProps) {
  const [currentProblem, setCurrentProblem] = useState({ num1: 0, num2: 0, answer: 0, operation: "addition" });
  const [userAnswer, setUserAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [gameStarted, setGameStarted] = useState(false);
  const [problemCount, setProblemCount] = useState(0);

  const generateProblem = () => {
    let num1, num2, answer, operation;
    
    switch (grade) {
      case "R":
        // Grade R: Simple addition with numbers 1-5
        num1 = Math.floor(Math.random() * 5) + 1;
        num2 = Math.floor(Math.random() * 5) + 1;
        answer = num1 + num2;
        operation = "addition";
        break;
      case "1":
        // Grade 1: Addition and subtraction with numbers 1-10
        num1 = Math.floor(Math.random() * 10) + 1;
        num2 = Math.floor(Math.random() * 10) + 1;
        if (Math.random() > 0.3) {
          answer = num1 + num2;
          operation = "addition";
        } else {
          // Ensure positive result for subtraction
          if (num1 < num2) [num1, num2] = [num2, num1];
          answer = num1 - num2;
          operation = "subtraction";
        }
        break;
      case "2":
        // Grade 2: Addition, subtraction, simple multiplication
        const rand = Math.random();
        if (rand > 0.6) {
          // Multiplication with smaller numbers
          num1 = Math.floor(Math.random() * 8) + 2;
          num2 = Math.floor(Math.random() * 8) + 2;
          answer = num1 * num2;
          operation = "multiplication";
        } else if (rand > 0.3) {
          // Addition with larger numbers
          num1 = Math.floor(Math.random() * 20) + 10;
          num2 = Math.floor(Math.random() * 20) + 10;
          answer = num1 + num2;
          operation = "addition";
        } else {
          // Subtraction with larger numbers
          num1 = Math.floor(Math.random() * 30) + 15;
          num2 = Math.floor(Math.random() * 15) + 5;
          answer = num1 - num2;
          operation = "subtraction";
        }
        break;
      case "3":
        // Grade 3: Advanced multiplication, division, larger operations
        const grade3Rand = Math.random();
        if (grade3Rand > 0.6) {
          // Multiplication with larger numbers
          num1 = Math.floor(Math.random() * 10) + 5;
          num2 = Math.floor(Math.random() * 8) + 3;
          answer = num1 * num2;
          operation = "multiplication";
        } else if (grade3Rand > 0.3) {
          // Division (ensure even division)
          answer = Math.floor(Math.random() * 12) + 3;
          num2 = Math.floor(Math.random() * 8) + 2;
          num1 = answer * num2;
          operation = "division";
        } else {
          // Advanced addition/subtraction with larger numbers
          if (Math.random() > 0.5) {
            num1 = Math.floor(Math.random() * 50) + 25;
            num2 = Math.floor(Math.random() * 30) + 10;
            answer = num1 + num2;
            operation = "addition";
          } else {
            num1 = Math.floor(Math.random() * 60) + 30;
            num2 = Math.floor(Math.random() * 25) + 10;
            answer = num1 - num2;
            operation = "subtraction";
          }
        }
        break;
      default:
        // Fallback to Grade 3 level
        num1 = Math.floor(Math.random() * 10) + 5;
        num2 = Math.floor(Math.random() * 8) + 3;
        answer = num1 * num2;
        operation = "multiplication";
        break;
    }
    
    setCurrentProblem({ num1, num2, answer, operation });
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
    switch (currentProblem.operation) {
      case "addition": return "+";
      case "subtraction": return "-";
      case "multiplication": return "×";
      case "division": return "÷";
      default: return "+";
    }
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
