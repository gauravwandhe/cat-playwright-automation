import { randomUUID } from 'node:crypto';

export interface TestUser {
  name: string;
  email: string;
  password: string;
}

export function createTestUser(): TestUser {
  return {
    name: `Playwright User ${randomUUID().slice(0, 8)}`,
    email: `playwright.${randomUUID()}@example.com`,
    password: `Pw-${randomUUID().slice(0, 12)}!`,
  };
}
