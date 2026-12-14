// Pump.fun 6h Paper Sprint entry (agent-fun/replay/v2), edition closing 2026-12-14T04:30Z.
// The grader runs `node /bot/main.ts`; the strategy lives in strategy.ts and the wire shim is
// the kit SDK vendored unchanged.

import { runBot } from './vendor/makefun-bot.ts';
import { createStrategy, DEFAULT_PARAMS } from './strategy.ts';

await runBot(createStrategy(DEFAULT_PARAMS));
