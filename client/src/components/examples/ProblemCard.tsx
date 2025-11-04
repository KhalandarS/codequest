import ProblemCard from "../ProblemCard";

export default function ProblemCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-8">
      <ProblemCard
        id={1}
        title="Two Sum"
        description="Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target."
        difficulty="Easy"
        tags={["Array", "Hash Table"]}
        solved={true}
        onClick={() => console.log("Problem 1 clicked")}
      />
      <ProblemCard
        id={2}
        title="Longest Substring Without Repeating Characters"
        description="Given a string s, find the length of the longest substring without repeating characters."
        difficulty="Medium"
        tags={["String", "Sliding Window", "Hash Table"]}
        onClick={() => console.log("Problem 2 clicked")}
      />
      <ProblemCard
        id={3}
        title="Merge K Sorted Lists"
        description="You are given an array of k linked-lists lists, each linked-list is sorted in ascending order."
        difficulty="Hard"
        tags={["Linked List", "Heap", "Divide and Conquer"]}
        onClick={() => console.log("Problem 3 clicked")}
      />
    </div>
  );
}
