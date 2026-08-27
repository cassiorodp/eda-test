import { makeServer } from './server';
import { runConsumer } from './consumer';
import { logger } from './db';

const port = 3003;

async function start() {
  try {
    const app = makeServer();
    app.listen(port, () => logger.info(`Balances API listening on ${port}`));
    await runConsumer();
  } catch (err) {
    logger.error({ err }, 'Failed to start service');
    process.exit(1);
  }
}

start();
