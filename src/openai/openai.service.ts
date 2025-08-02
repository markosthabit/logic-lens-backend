import { Injectable } from '@nestjs/common';
import { ConfigurationService } from '../config/configuration';
import { catchError, map } from 'rxjs/operators';
import { AxiosError } from 'axios';
import { throwError } from 'rxjs';
import { HttpService } from '@nestjs/axios';

@Injectable()
export class OpenAIService {
  private readonly apiUrl = 'https://api.openai.com/v1';

  constructor(
    private readonly httpService: HttpService,
    private readonly configService: ConfigurationService,
  ) {}

  async createEmbedding(text: string): Promise<number[]> {
    const { apiKey, model } = this.configService.getOpenAIConfig();
    const response = await this.httpService
      .post(
        `${this.apiUrl}/embeddings`,
        {
          input: text,
          model: model,
        },
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
        },
      )
      .pipe(
        map((res) => res.data.data[0].embedding),
        catchError(this.handleOpenAIError),
      )
      .toPromise();

    return response;
  }

  async generateResponse(messages: any[]): Promise<string> {
    const { apiKey } = this.configService.getOpenAIConfig();
    const response = await this.httpService
      .post(
        `${this.apiUrl}/chat/completions`,
        {
          model: 'gpt-4o-mini',
          messages,
          response_format: { type: 'json_object' },
        },
        {
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
        },
      )
      .pipe(
        map((res) => res.data.choices[0].message.content),
        catchError(this.handleOpenAIError),
      )
      .toPromise();

    return response;
  }

  private handleOpenAIError(error: AxiosError) {
    if (error.response) {
      // Handle rate limits (429) and other API errors
      if (error.response.status === 429) {
        const retryAfter = error.response.headers['retry-after'] || 20;
        return throwError(
          `API rate limit exceeded. Retry after ${retryAfter} seconds.`,
        );
      }

      return throwError(
        `OpenAI API error: ${error.response.status} - ${JSON.stringify(error.response.data)}`,
      );
    }
    return throwError('Network error connecting to OpenAI API');
  }
}
