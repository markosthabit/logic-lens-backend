import { Injectable } from '@nestjs/common';
import {
  RunnableSequence,
  RunnablePassthrough,
} from '@langchain/core/runnables';
import { ChatPromptTemplate } from '@langchain/core/prompts';
import { JsonOutputParser } from '@langchain/core/output_parsers';
import { ChatOpenAI } from '@langchain/openai';
import { z } from 'zod';
import { zodToJsonSchema } from 'zod-to-json-schema';
import { AnalysisResultDto } from './dto/analysis-result.dto';

/**
 * Service for analyzing sentences for logical fallacies using a chain of LangChain runnables.
 * The service performs the following steps:
 * 1. Detects logical fallacies in the input sentence.
 * 2. Explains the detected fallacies.
 * 3. Suggests reframed, logically sound alternatives.
 * 4. Generates counterarguments addressing the fallacies.
 */
@Injectable()
export class FallacyChainService {
  private analysisChain: RunnableSequence;
  private readonly modelName = 'gpt-4o-mini';

  constructor() {
    this.analysisChain = this.createAnalysisChain();
  }

  /**
   * Creates and returns the analysis chain composed of multiple runnables.
   * Each step processes the input sentence and accumulates results progressively.
   */
  private createAnalysisChain() {
    // Initialize the OpenAI model with specified parameters for consistent and concise responses
    const model = new ChatOpenAI({
      modelName: this.modelName,
      temperature: 0.3, // Low temperature for predictable outputs
      maxTokens: 1024, // Limit token usage for efficiency
    });

    // Helper function to escape curly braces in JSON schemas to prevent template misinterpretation
    const escapeBraces = (str: string) => {
      return str.replace(/{/g, '{{').replace(/}/g, '}}');
    };

    // Define Zod schemas for the expected output structures of each analysis step
    const detectionSchema = z.object({
      fallacies: z
        .array(z.string())
        .describe('List of identified logical fallacies'),
      flaggedParts: z
        .array(z.string())
        .describe('Specific parts of text where fallacies were detected'),
    });

    const explanationSchema = z.object({
      explanations: z
        .array(z.string())
        .describe('Concise explanations for each detected fallacy'),
    });

    const reframingSchema = z.object({
      reframed: z
        .array(z.string())
        .describe('Logically sound alternative phrasings'),
    });

    const counterSchema = z.object({
      counterarguments: z
        .array(z.string())
        .describe('Persuasive counterarguments exposing the flaws'),
    });

    // Create ChatPromptTemplates for each analysis step, defining the role, task, and expected output format
    // Escaping braces ensures the JSON schema is treated as a string literal in the template
    const detectionPrompt = ChatPromptTemplate.fromTemplate(`
      ROLE: Expert in logical fallacies
      TASK: Analyze the following statement for logical fallacies
      STATEMENT: "{sentence}"
      
      INSTRUCTIONS:
      1. Identify all logical fallacies present
      2. Specify the exact text segments containing fallacies
      3. Output in JSON format
      
      OUTPUT SCHEMA: ${escapeBraces(JSON.stringify(zodToJsonSchema(detectionSchema)))}
    `);

    const explanationPrompt = ChatPromptTemplate.fromTemplate(`
      ROLE: Debate coach and critical thinking expert
      CONTEXT: 
        - Original statement: "{sentence}"
        - Detected fallacies: {fallacies}
        - Flagged parts: {flaggedParts}
      
      TASK: For each fallacy:
      1. Explain why it's logically flawed
      2. Point out the specific reasoning error
      3. Keep explanations concise (1 sentence per fallacy)
      
      OUTPUT SCHEMA: ${escapeBraces(JSON.stringify(zodToJsonSchema(explanationSchema)))}
    `);

    const reframingPrompt = ChatPromptTemplate.fromTemplate(`
      ROLE: Communication specialist
      CONTEXT: 
        - Original statement: "{sentence}"
        - Detected fallacies: {fallacies}
        - Flagged parts: {flaggedParts}
        - Fallacy explanations: {explanations}
      
      TASK: Create alternative phrasings that:
      1. Maintain the original intent
      2. Avoid logical fallacies
      3. Are logically sound
      4. Use clear and easy-to-understand language
      5. Provide 2-3 alternatives
      
      OUTPUT SCHEMA: ${escapeBraces(JSON.stringify(zodToJsonSchema(reframingSchema)))}
    `);

    const counterPrompt = ChatPromptTemplate.fromTemplate(`
      ROLE: Debate champion and rhetoric expert
      CONTEXT: 
        - Original statement: "{sentence}"
        - Detected fallacies: {fallacies}
        - Fallacy explanations: {explanations}
        - Reframed alternatives: {reframed}
      
      TASK: Generate three counterarguments that:
      1. Directly address each fallacy
      2. Provide logical rebuttals
      3. Offer evidence-based responses
      4. Maintain a respectful tone
      5. Use clear and easily-understood language
      6. Two sentences long maximum
      
      OUTPUT SCHEMA: ${escapeBraces(JSON.stringify(zodToJsonSchema(counterSchema)))}
    `);

    // Define individual runnables for each analysis step: detection, explanation, reframing, and counterargument generation
    const detectionRunnable = RunnableSequence.from([
      // Map input to match the prompt's expected format
      (input: { sentence: string }) => ({ sentence: input.sentence }),
      detectionPrompt,
      model,
      new JsonOutputParser(), // Parse the model's JSON output
    ]);

    const explanationRunnable = RunnableSequence.from([
      // Map input to provide context for explaining fallacies
      (input: {
        sentence: string;
        detection: { fallacies: string[]; flaggedParts: string[] };
      }) => ({
        sentence: input.sentence,
        fallacies: input.detection.fallacies,
        flaggedParts: input.detection.flaggedParts,
      }),
      explanationPrompt,
      model,
      new JsonOutputParser(),
    ]);

    const reframingRunnable = RunnableSequence.from([
      // Map input to provide context for reframing the statement
      (input: {
        sentence: string;
        detection: { fallacies: string[]; flaggedParts: string[] };
        explanations: string[];
      }) => ({
        sentence: input.sentence,
        fallacies: input.detection.fallacies,
        flaggedParts: input.detection.flaggedParts,
        explanations: input.explanations,
      }),
      reframingPrompt,
      model,
      new JsonOutputParser(),
    ]);

    const counterRunnable = RunnableSequence.from([
      // Map input to provide context for generating counterarguments
      (input: {
        sentence: string;
        detection: { fallacies: string[]; flaggedParts: string[] };
        explanations: string[];
        reframed: string[];
      }) => ({
        sentence: input.sentence,
        fallacies: input.detection.fallacies,
        explanations: input.explanations,
        reframed: input.reframed,
      }),
      counterPrompt,
      model,
      new JsonOutputParser(),
    ]);

    // Construct the analysis chain using RunnableSequence and RunnablePassthrough.assign to accumulate outputs from each step
    return RunnableSequence.from([
      RunnablePassthrough.assign({
        detection: detectionRunnable, // Detect fallacies first
      }),
      RunnablePassthrough.assign({
        explanations: explanationRunnable, // Explain detected fallacies
      }),
      RunnablePassthrough.assign({
        reframed: reframingRunnable, // Suggest reframed alternatives
      }),
      RunnablePassthrough.assign({
        counterarguments: counterRunnable, // Generate counterarguments
      }),
    ]);
  }

  /**
   * Analyzes the given sentence by invoking the analysis chain and maps the result to an AnalysisResultDto.
   * Handles errors by logging them and returning a default result with empty arrays.
   * @param sentence The input sentence to analyze
   * @returns A promise resolving to the analysis result
   */
  async analyze(sentence: string): Promise<AnalysisResultDto> {
    try {
      const result = await this.analysisChain.invoke({ sentence });
      return {
        original: result.sentence,
        fallacies: result.detection?.fallacies || [],
        explanations: result.explanations || [],
        reframed: result.reframed || [],
        counterarguments: result.counterarguments || [],
      };
    } catch (error) {
      console.error('Chain analysis failed:', error);
      return {
        original: sentence,
        fallacies: [],
        explanations: [],
        reframed: [],
        counterarguments: [],
      };
    }
  }
}
