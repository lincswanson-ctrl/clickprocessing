export interface IdempotencyRecord<T = unknown> {
  key: string;
  requestHash: string;
  response: T;
  createdAt: string;
}

export interface IdempotencyStore<T = unknown> {
  get(key: string): Promise<IdempotencyRecord<T> | null>;
  save(record: IdempotencyRecord<T>): Promise<void>;
}

export class InMemoryIdempotencyStore<T = unknown> implements IdempotencyStore<T> {
  private readonly map = new Map<string, IdempotencyRecord<T>>();

  async get(key: string): Promise<IdempotencyRecord<T> | null> {
    return this.map.get(key) ?? null;
  }

  async save(record: IdempotencyRecord<T>): Promise<void> {
    this.map.set(record.key, record);
  }
}
