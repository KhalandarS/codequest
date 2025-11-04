import { useState } from "react";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import DifficultyBadge from "@/components/DifficultyBadge";
import CodeEditor from "@/components/CodeEditor";
import TestResults from "@/components/TestResults";
import { Play, ChevronLeft } from "lucide-react";
import { Link } from "wouter";

export default function ProblemDetail() {
  const [, params] = useRoute("/problem/:id");
  const [isRunning, setIsRunning] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const problem = {
    id: params?.id,
    title: "Two Sum",
    difficulty: "Easy" as const,
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume that each input would have exactly one solution, and you may not use the same element twice.",
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "Because nums[0] + nums[1] == 9, we return [0, 1].",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: "Because nums[1] + nums[2] == 6, we return [1, 2].",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
      "Only one valid answer exists.",
    ],
    tags: ["Array", "Hash Table"],
    xpReward: 50,
  };

  const mockTestCases = [
    {
      id: 1,
      input: "[2,7,11,15], target=9",
      expectedOutput: "[0,1]",
      actualOutput: "[0,1]",
      passed: true,
    },
    {
      id: 2,
      input: "[3,2,4], target=6",
      expectedOutput: "[1,2]",
      actualOutput: "[1,2]",
      passed: true,
    },
    {
      id: 3,
      input: "[3,3], target=6",
      expectedOutput: "[0,1]",
      actualOutput: "[0,1]",
      passed: true,
    },
  ];

  const handleRunCode = () => {
    setIsRunning(true);
    console.log("Running code...");
    setTimeout(() => {
      setIsRunning(false);
      setShowResults(true);
    }, 1500);
  };

  const defaultCode = `def twoSum(nums, target):
    # Write your solution here
    pass`;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <Link href="/problems">
        <Button variant="ghost" className="mb-4" data-testid="button-back">
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Problems
        </Button>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground mb-3">{problem.title}</h1>
            <div className="flex items-center gap-2 mb-4">
              <DifficultyBadge difficulty={problem.difficulty} />
              {problem.tags.map((tag) => (
                <Badge key={tag} variant="secondary" data-testid={`tag-${tag.toLowerCase()}`}>
                  {tag}
                </Badge>
              ))}
              <Badge className="bg-primary/10 text-primary no-default-hover-elevate no-default-active-elevate">
                +{problem.xpReward} XP
              </Badge>
            </div>
          </div>

          <div className="prose prose-sm max-w-none mb-8">
            <h2 className="text-xl font-semibold text-foreground mb-3">Description</h2>
            <p className="text-foreground">{problem.description}</p>

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Examples</h3>
            {problem.examples.map((example, index) => (
              <div key={index} className="p-4 rounded-lg border bg-muted/30 mb-3">
                <p className="font-mono text-sm text-foreground mb-1">
                  <strong>Input:</strong> {example.input}
                </p>
                <p className="font-mono text-sm text-foreground mb-1">
                  <strong>Output:</strong> {example.output}
                </p>
                <p className="text-sm text-muted-foreground">
                  <strong>Explanation:</strong> {example.explanation}
                </p>
              </div>
            ))}

            <h3 className="text-lg font-semibold text-foreground mt-6 mb-3">Constraints</h3>
            <ul className="list-disc pl-5 space-y-1">
              {problem.constraints.map((constraint, index) => (
                <li key={index} className="text-foreground">{constraint}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:sticky lg:top-20 h-fit">
          <div className="h-[600px] mb-4">
            <CodeEditor defaultLanguage="python" defaultCode={defaultCode} />
          </div>
          <Button
            className="w-full font-semibold"
            onClick={handleRunCode}
            disabled={isRunning}
            data-testid="button-run-code"
          >
            {isRunning ? (
              "Running Tests..."
            ) : (
              <>
                <Play className="h-4 w-4 mr-2" />
                Run Code
              </>
            )}
          </Button>
          {showResults && (
            <TestResults testCases={mockTestCases} executionTime="42ms" />
          )}
        </div>
      </div>
    </div>
  );
}
