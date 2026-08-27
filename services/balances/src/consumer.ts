import { Kafka } from 'kafkajs';
import { getConnection, logger } from './db';

const kafka = new Kafka({
  brokers: ['kafka:29092'],
});
const consumer = kafka.consumer({
  groupId: 'balances-group',
});

export async function runConsumer() {
  await consumer.connect();
  await consumer.subscribe({
    topic: 'transactions',
    fromBeginning: true,
  });
  logger.info('Balances consumer connected and subscribed');

  await consumer.run({
    eachMessage: async ({ topic, partition, message }) => {
      try {
        if (!message.value) return;
        const payload = JSON.parse(message.value.toString());
        // message structure: { Name: 'TransactionCreated', Payload: { id, account_id_from, account_id_to, amount } }
        const event = payload;
        const body = event.Payload || event.payload || event;
        const accountFrom =
          body.account_id_from || body.AccountIDFrom || body.accountIdFrom;
        const accountTo =
          body.account_id_to || body.AccountIDTo || body.accountIdTo;
        const amount = parseFloat(body.amount || body.Amount || 0);
        if (!accountFrom || !accountTo || !amount) {
          logger.warn({ topic, partition }, 'Message missing required fields', {
            body,
          });
          return;
        }
        const conn = await getConnection();
        try {
          await conn.beginTransaction();
          // decrement from
          await conn.query(
            'UPDATE balances SET balance = balance - ? WHERE account_id = ?',
            [amount, accountFrom],
          );
          // increment to
          await conn.query(
            'UPDATE balances SET balance = balance + ? WHERE account_id = ?',
            [amount, accountTo],
          );
          await conn.commit();
          logger.info(
            { accountFrom, accountTo, amount },
            'Processed transaction event',
          );
        } catch (err) {
          await conn.rollback();
          logger.error({ err }, 'DB error handling event');
        } finally {
          conn.release();
        }
      } catch (err) {
        logger.error({ err }, 'Failed to process Kafka message');
      }
    },
  });
}
