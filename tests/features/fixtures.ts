// features/fixtures.ts
import { test as base, createBdd } from 'playwright-bdd';

type Fixtures = { loginToken: string };

export const test = base.extend<Fixtures>({
  loginToken: async ({ request }, use) => {
    const res = await request.post('/api/login', {
      data: { email: 'student', password: 'Password123' },
    });
    const { token } = await res.json();
    await use(token);
  },
});

export const { Given, When, Then } = createBdd(test);