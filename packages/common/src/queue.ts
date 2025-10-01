export type QueueMessage = { type: string; payload: any };
export interface QueueDriver {
  publish(topic: string, msg: QueueMessage): Promise<void>;
  subscribe(topic: string, handler: (msg: QueueMessage) => Promise<void>): void;
}

export class InMemoryQueue implements QueueDriver {
  private handlers: Record<string, ((m: QueueMessage)=>Promise<void>)[]> = {};
  async publish(topic: string, msg: QueueMessage) {
    for (const h of this.handlers[topic] || []) await h(msg);
  }
  subscribe(topic: string, handler: (msg: QueueMessage)=>Promise<void>) {
    this.handlers[topic] = this.handlers[topic] || [];
    this.handlers[topic].push(handler);
  }
}
