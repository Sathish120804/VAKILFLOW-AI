import { createApp } from './app';
import { env } from './config/env';

const app = createApp();

app.listen(env.PORT, () => {
  console.log(`VakilFlow AI server skeleton listening on port ${env.PORT}`);
});
