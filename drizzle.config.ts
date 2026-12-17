import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  dialect: 'sqlite',
  driver: 'expo',
  schema: './src/lib/db/entities/index.ts',
  out: './src/lib/db/migrations',
});
