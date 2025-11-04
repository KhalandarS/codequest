import { CheckCircle, XCircle } from "lucide-react";

interface TestCase {
  id: number;
  input: string;
  expectedOutput: string;
  actualOutput?: string;
  passed: boolean;
}

interface TestResultsProps {
  testCases: TestCase[];
  executionTime?: string;
  error?: string;
}

export default function TestResults({ testCases, executionTime, error }: TestResultsProps) {
  const passedCount = testCases.filter((tc) => tc.passed).length;
  const totalCount = testCases.length;

  return (
    <div className="mt-4" data-testid="test-results">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Test Results</h3>
        <span className="text-sm text-muted-foreground">
          {passedCount} / {totalCount} Passed
          {executionTime && ` • ${executionTime}`}
        </span>
      </div>

      {error && (
        <div className="p-4 rounded-lg bg-destructive/10 border border-destructive mb-4">
          <p className="font-mono text-sm text-destructive">{error}</p>
        </div>
      )}

      <div className="space-y-2 max-h-48 overflow-y-auto">
        {testCases.map((testCase) => (
          <div
            key={testCase.id}
            className={`p-3 rounded-lg border flex items-center justify-between ${
              testCase.passed
                ? "bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800"
                : "bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-800"
            }`}
            data-testid={`test-case-${testCase.id}`}
          >
            <div className="flex-1">
              <p className="text-sm font-medium text-foreground mb-1">
                Test Case {testCase.id}
              </p>
              <p className="text-xs text-muted-foreground font-mono">
                Input: {testCase.input}
              </p>
              {!testCase.passed && testCase.actualOutput && (
                <p className="text-xs text-muted-foreground font-mono mt-1">
                  Expected: {testCase.expectedOutput} | Got: {testCase.actualOutput}
                </p>
              )}
            </div>
            <div>
              {testCase.passed ? (
                <CheckCircle className="h-5 w-5 text-green-600 dark:text-green-400" />
              ) : (
                <XCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
