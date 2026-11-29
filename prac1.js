function calculateGrade(score) {
  if (typeof score !== "number" || isNaN(score)) return "Invalid Score";
  if (score < 0 || score > 100) return "Invalid Score";
  if (score >= 70) return "A";
  if (score >= 60) return "B";
  if (score >= 50) return "C";
  if (score >= 45) return "D";
  if (score >= 40) return "E";
  return "F";
}

console.log(calculateGrade(76)); // A
console.log(calculateGrade(101)); // Invalid Score