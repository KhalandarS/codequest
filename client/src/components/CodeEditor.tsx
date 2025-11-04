import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface CodeEditorProps {
  defaultLanguage?: string;
  defaultCode?: string;
  onCodeChange?: (code: string) => void;
  onLanguageChange?: (language: string) => void;
}

export default function CodeEditor({
  defaultLanguage = "python",
  defaultCode = "",
  onCodeChange,
  onLanguageChange,
}: CodeEditorProps) {
  const [language, setLanguage] = useState(defaultLanguage);
  const [code, setCode] = useState(defaultCode);

  const handleLanguageChange = (value: string) => {
    setLanguage(value);
    onLanguageChange?.(value);
    console.log("Language changed to:", value);
  };

  const handleCodeChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setCode(e.target.value);
    onCodeChange?.(e.target.value);
  };

  return (
    <div className="h-full flex flex-col rounded-xl overflow-hidden border bg-card">
      <div className="flex items-center justify-between p-2 border-b bg-muted/30">
        <span className="text-sm font-medium text-muted-foreground px-2">Code Editor</span>
        <Select value={language} onValueChange={handleLanguageChange}>
          <SelectTrigger className="w-40" data-testid="select-language">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="python">Python</SelectItem>
            <SelectItem value="javascript">JavaScript</SelectItem>
            <SelectItem value="cpp">C++</SelectItem>
            <SelectItem value="java">Java</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <textarea
        value={code}
        onChange={handleCodeChange}
        placeholder="Write your code here..."
        className="flex-1 p-4 font-mono text-sm bg-card text-foreground resize-none focus:outline-none"
        data-testid="textarea-code"
      />
    </div>
  );
}
