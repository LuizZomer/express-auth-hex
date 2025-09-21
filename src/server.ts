import { createApp } from './app';
import { prisma } from './shared/infra/PrismaClient';

const app = createApp();
const port = process.env.PORT ?? 3333;

app.listen(port, async () => {
  console.log(`Server running on http://localhost:${port}`);
  try {
    await prisma.$connect();
    console.log('Prisma connected');
  } catch (err) {
    console.error('Prisma connection failed', err);
  }
});
