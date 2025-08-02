export function buildPrompt(sentence: string, context: any[]): string {
  const contextString = context.map(f => 
    `- ${f.name}: ${f.definition}\n  Example: "${f.example}"`
  ).join('\n\n');

  return `ROLE: You're a logical fallacy expert. Use ONLY the context below.

CONTEXT:
${contextString}

TASK:
Analyze: "${sentence}"
1. Identify EXACTLY ONE fallacy name from context (use the exact name)
2. Explain the match in 1 concise sentence
3. If no fallacy matches: set "fallacy" to "None" and explanation to "No fallacy detected"

OUTPUT FORMAT: JSON, like the following 
{ 
  "fallacy": "Fallacy Name or None",
  "explanation": "Your explanation here", 
}`;
}
