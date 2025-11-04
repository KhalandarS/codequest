import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { Plus, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface TestCase {
  id: string;
  input: string;
  expectedOutput: string;
}

export default function Admin() {
  const { toast } = useToast();
  const [step, setStep] = useState(1);
  const [testCases, setTestCases] = useState<TestCase[]>([
    { id: "1", input: "", expectedOutput: "" },
  ]);

  const addTestCase = () => {
    const newId = (testCases.length + 1).toString();
    setTestCases([...testCases, { id: newId, input: "", expectedOutput: "" }]);
  };

  const removeTestCase = (id: string) => {
    setTestCases(testCases.filter((tc) => tc.id !== id));
  };

  const handleSubmit = () => {
    console.log("Problem submitted");
    toast({
      title: "Problem Created!",
      description: "The problem has been successfully added to the repository.",
    });
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">Upload and manage coding problems</p>
      </div>

      <div className="mb-8">
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-300"
            style={{ width: `${(step / 3) * 100}%` }}
          />
        </div>
        <div className="flex justify-between mt-2">
          <span className={`text-sm ${step >= 1 ? "text-primary font-semibold" : "text-muted-foreground"}`}>
            Details
          </span>
          <span className={`text-sm ${step >= 2 ? "text-primary font-semibold" : "text-muted-foreground"}`}>
            Test Cases
          </span>
          <span className={`text-sm ${step >= 3 ? "text-primary font-semibold" : "text-muted-foreground"}`}>
            Review
          </span>
        </div>
      </div>

      <Card className="p-8">
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <Label htmlFor="title">Problem Title</Label>
              <Input
                id="title"
                placeholder="e.g., Two Sum"
                className="mt-2"
                data-testid="input-problem-title"
              />
            </div>
            <div>
              <Label htmlFor="difficulty">Difficulty</Label>
              <Select>
                <SelectTrigger className="mt-2" data-testid="select-difficulty">
                  <SelectValue placeholder="Select difficulty" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Describe the problem..."
                className="mt-2 min-h-32"
                data-testid="textarea-description"
              />
            </div>
            <div>
              <Label htmlFor="tags">Tags (comma separated)</Label>
              <Input
                id="tags"
                placeholder="e.g., Array, Hash Table, Dynamic Programming"
                className="mt-2"
                data-testid="input-tags"
              />
            </div>
            <div>
              <Label htmlFor="xp">XP Reward</Label>
              <Input
                id="xp"
                type="number"
                placeholder="50"
                className="mt-2"
                data-testid="input-xp"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <Label>Test Cases</Label>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={addTestCase}
                  data-testid="button-add-test-case"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Add Test Case
                </Button>
              </div>
              <div className="space-y-4">
                {testCases.map((testCase, index) => (
                  <Card key={testCase.id} className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-semibold text-foreground">Test Case {index + 1}</h4>
                      {testCases.length > 1 && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => removeTestCase(testCase.id)}
                          data-testid={`button-remove-test-${testCase.id}`}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                    <div className="space-y-3">
                      <div>
                        <Label htmlFor={`input-${testCase.id}`}>Input</Label>
                        <Input
                          id={`input-${testCase.id}`}
                          placeholder='e.g., [2,7,11,15], target=9'
                          className="mt-1 font-mono text-sm"
                          data-testid={`input-test-input-${testCase.id}`}
                        />
                      </div>
                      <div>
                        <Label htmlFor={`output-${testCase.id}`}>Expected Output</Label>
                        <Input
                          id={`output-${testCase.id}`}
                          placeholder='e.g., [0,1]'
                          className="mt-1 font-mono text-sm"
                          data-testid={`input-test-output-${testCase.id}`}
                        />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center py-8">
              <h3 className="text-2xl font-semibold text-foreground mb-2">Review Your Problem</h3>
              <p className="text-muted-foreground mb-8">
                Please review the details before submitting
              </p>
              <div className="p-6 rounded-lg bg-muted/30 text-left max-w-md mx-auto space-y-2">
                <p className="text-sm text-muted-foreground">Title:</p>
                <p className="font-semibold text-foreground mb-4">Problem Title Preview</p>
                <p className="text-sm text-muted-foreground">Test Cases:</p>
                <p className="font-semibold text-foreground">{testCases.length} test cases</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex justify-between mt-8 pt-6 border-t">
          <Button
            variant="outline"
            onClick={() => setStep(Math.max(1, step - 1))}
            disabled={step === 1}
            data-testid="button-previous"
          >
            Previous
          </Button>
          {step < 3 ? (
            <Button
              onClick={() => setStep(Math.min(3, step + 1))}
              data-testid="button-next"
            >
              Next
            </Button>
          ) : (
            <Button onClick={handleSubmit} data-testid="button-submit-problem">
              Submit Problem
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
}
