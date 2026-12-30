// Tests for intent classifier
import { describe, it, expect } from 'vitest';
import { classifyIntent, Intent } from '../../../src/agents/shopper/intent';

describe('Intent Classifier', () => {
  it('should detect search intent', () => {
    const result = classifyIntent('find me some headphones');
    expect(result.intent).toBe('search');
    expect(result.entities.product).toBe('headphones');
    expect(result.confidence).toBeGreaterThan(0);
  });

  it('should detect buy intent', () => {
    const result = classifyIntent('buy a mechanical keyboard');
    expect(result.intent).toBe('buy');
    expect(result.entities.product).toBe('a mechanical keyboard');
    expect(result.confidence).toBeGreaterThan(0);
  });

  it('should detect compare intent', () => {
    const result = classifyIntent('compare wireless vs wired mice');
    expect(result.intent).toBe('compare');
    expect(result.confidence).toBeGreaterThan(0);
  });

  it('should detect order_status intent', () => {
    const result = classifyIntent('where is my order ABC-123');
    expect(result.intent).toBe('order_status');
    expect(result.entities.orderId).toBe('ABC-123');
    expect(result.confidence).toBeGreaterThan(0);
  });

  it('should handle unknown message', () => {
    const result = classifyIntent('hello there');
    expect(result.intent).toBe('search');
    expect(result.confidence).toBe(0.5);
  });

  it('should extract category hints', () => {
    const result = classifyIntent('show me office chairs');
    expect(result.entities.category).toBe('furniture');
  });
});
