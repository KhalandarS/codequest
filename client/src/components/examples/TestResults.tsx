import TestResults from "../TestResults";

export default function TestResultsExample() {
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
      actualOutput: "[0,2]",
      passed: false,
    },
  ];

  return (
    <div className="p-8 max-w-2xl">
      <TestResults
        testCases={mockTestCases}
        executionTime="42ms"
      />
    </div>
  );
}
