import { Injectable } from '@nestjs/common';
import { FallacyChainService } from './fallacy-chain.service';
import { QdrantService } from '../qdrant/qdrant.service';
import { OpenAIService } from '../openai/openai.service';

@Injectable()
export class FallacyService {
  constructor(
    private readonly fallacyChainService: FallacyChainService,
    private readonly qdrantService: QdrantService,
    private readonly openaiService: OpenAIService,
  ) {}

  async analyze(sentence: string): Promise<any> {
    // Use the new chain service for analysis
    return this.fallacyChainService.analyze(sentence);
  }
}
