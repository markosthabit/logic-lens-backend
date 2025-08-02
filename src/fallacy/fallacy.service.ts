import { Injectable } from '@nestjs/common';
import { OpenAIService } from '../openai/openai.service';
import { QdrantService } from '../qdrant/qdrant.service';
import { buildPrompt } from '../utils/prompt-builder';

@Injectable()
export class FallacyService {
  constructor(
    private readonly openaiService: OpenAIService,
    private readonly qdrantService: QdrantService,
  ) {}

  async analyze(
    sentence: string,
  ): Promise<{ fallacy: string; explanation: string }> {
    try {
      // Step 1: Create embedding for input sentence
      const embedding = await this.openaiService.createEmbedding(sentence);

      // Step 2: Retrieve top 3 similar fallacies from Qdrant
      const context = await this.qdrantService.searchSimilar(embedding, 3);

      // Step 3: Build RAG prompt with context
      const prompt = buildPrompt(sentence, context);

      // Step 4: Generate analysis with OpenAI
      const messages = [
        { role: 'system', content: 'You are a logical fallacy expert' },
        { role: 'user', content: prompt },
      ];

      const response = await this.openaiService.generateResponse(messages);

      // Step 5: Parse and return JSON response
      return JSON.parse(response);
    } catch (error) {
      console.error('RAG analysis failed:', error);
      return {
        fallacy: 'Analysis Error',
        explanation: 'Failed to process the request. Please try again.',
      };
    }
  }
}
