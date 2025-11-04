import CodeEditor from "../CodeEditor";

export default function CodeEditorExample() {
  const defaultCode = `def two_sum(nums, target):
    # Write your solution here
    pass`;

  return (
    <div className="p-8 h-[600px]">
      <CodeEditor
        defaultLanguage="python"
        defaultCode={defaultCode}
        onCodeChange={(code) => console.log("Code changed:", code)}
        onLanguageChange={(lang) => console.log("Language changed:", lang)}
      />
    </div>
  );
}
