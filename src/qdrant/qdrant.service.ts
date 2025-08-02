import { Injectable, OnModuleInit } from '@nestjs/common';
import { QdrantClient } from '@qdrant/js-client-rest';
import { ConfigurationService } from '../config/configuration';
import { OpenAIService } from '../openai/openai.service';
import { FALLACIES } from 'src/fallacy/fallacies.data';

@Injectable()
export class QdrantService implements OnModuleInit {
  private client: QdrantClient;
  private collectionName = 'fallacies';

  constructor(
    private configService: ConfigurationService,
    private openaiService: OpenAIService,
  ) {}

  async onModuleInit() {
    this.client = new QdrantClient({ url: 'http://localhost:6333' });

    try {
      await this.client.getCollection(this.collectionName);
      console.log(`Collection ${this.collectionName} already exists`);
    } catch (error) {
      if (error.status === 404) {
        try {
          await this.client.createCollection(this.collectionName, {
            vectors: {
              size: 1536,
              distance: 'Cosine',
            },
          });
          console.log(`Collection ${this.collectionName} created`);
        } catch (createError) {
          console.error('Error creating collection:', createError);
          throw createError;
        }
      } else {
        console.error('Error checking collection:', error);
        throw error;
      }
    }

    try {
      await this.seedDatabase();
    } catch (seedError) {
      console.error('Error seeding database:', seedError);
      throw seedError;
    }
  }
  async seedDatabase() {
    const fallacies = FALLACIES;

    const points = fallacies.map((fallacy, index) => ({
      id: index + 1, // Use integer IDs (1, 2, ...)
      vector: [] as number[],
      payload: {
        name: fallacy.name,
        definition: fallacy.definition,
        example: fallacy.example,
        keywords: fallacy.keywords,
        originalId: fallacy.id, // Store original ID in payload if needed
      },
    }));

    const embeddings = await Promise.all(
      fallacies.map(async (f) => {
        const embedding = await this.openaiService.createEmbedding(
          `${f.name}: ${f.definition} | Example: ${f.example}`,
        );
        if (!Array.isArray(embedding) || embedding.length !== 1536) {
          throw new Error(`Invalid embedding for ${f.name}`);
        }
        return embedding;
      }),
    );

    embeddings.forEach((embedding, index) => {
      points[index].vector = embedding;
    });

    await this.client.upsert(this.collectionName, {
      points,
      wait: true,
    });

    console.log(`Seeded ${points.length} fallacies`);
  }

  async searchSimilar(vector: number[], limit = 3) {
    const results = await this.client.search(this.collectionName, {
      vector,
      limit,
      with_payload: true,
    });

    return results.map((result) => ({
      score: result.score,
      name: result.payload?.name,
      definition: result.payload?.definition,
      example: result.payload?.example,
    }));
  }
}
