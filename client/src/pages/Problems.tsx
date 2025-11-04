import { useState } from "react";
import ProblemCard from "@/components/ProblemCard";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";
import { useLocation } from "wouter";

export default function Problems() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  const allProblems = [
    {
      id: 1,
      title: "Two Sum",
      description: "Find two numbers that add up to a target value in an array.",
      difficulty: "Easy" as const,
      tags: ["Array", "Hash Table"],
      solved: true,
    },
    {
      id: 2,
      title: "Add Two Numbers",
      description: "Add two numbers represented as linked lists.",
      difficulty: "Medium" as const,
      tags: ["Linked List", "Math"],
      solved: false,
    },
    {
      id: 3,
      title: "Longest Substring Without Repeating Characters",
      description: "Find the length of the longest substring without repeating characters.",
      difficulty: "Medium" as const,
      tags: ["String", "Sliding Window"],
      solved: false,
    },
    {
      id: 4,
      title: "Median of Two Sorted Arrays",
      description: "Find the median of two sorted arrays.",
      difficulty: "Hard" as const,
      tags: ["Array", "Binary Search"],
      solved: false,
    },
    {
      id: 5,
      title: "Valid Parentheses",
      description: "Determine if a string of parentheses is valid.",
      difficulty: "Easy" as const,
      tags: ["Stack", "String"],
      solved: false,
    },
    {
      id: 6,
      title: "Merge K Sorted Lists",
      description: "Merge k sorted linked lists into one sorted list.",
      difficulty: "Hard" as const,
      tags: ["Linked List", "Heap"],
      solved: false,
    },
  ];

  const filteredProblems = allProblems.filter((problem) => {
    const matchesSearch = problem.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesDifficulty =
      difficultyFilter === "all" || problem.difficulty.toLowerCase() === difficultyFilter;
    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">All Problems</h1>
        <p className="text-muted-foreground">
          Browse and solve coding challenges to level up
        </p>
      </div>

      <div className="flex gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search problems..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-problems"
          />
        </div>
        <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
          <SelectTrigger className="w-40" data-testid="select-difficulty-filter">
            <SelectValue placeholder="Difficulty" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="easy">Easy</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="hard">Hard</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProblems.map((problem) => (
          <ProblemCard
            key={problem.id}
            {...problem}
            onClick={() => setLocation(`/problem/${problem.id}`)}
          />
        ))}
      </div>
    </div>
  );
}
