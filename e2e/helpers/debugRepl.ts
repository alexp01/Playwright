import net from 'node:net';
import repl from 'node:repl';
import { test } from '@playwright/test';

/**
 * Pauses the test and opens a live command prompt with `page` (and anything
 * else you pass) ready to use.
 *
 *   await debugRepl({ page, expect });
 *
 * Then, in a second terminal:   nc localhost 5001
 * Type commands like:           await page.locator('li').count()
 * Type .exit to let the test continue.
 */
export function debugRepl(vars: Record<string, unknown>, port = 5001): Promise<void> {
  test.setTimeout(0); // don't let the test time out while you experiment

  return new Promise((resolve) => {
    const server = net.createServer((socket) => {
      const r = repl.start({
        prompt: 'pw> ',
        input: socket,
        output: socket,
        terminal: false,
        useGlobal: false,
      });
      Object.assign(r.context, vars);

      const done = () => {
        socket.end();
        server.close();
        resolve();
      };
      r.on('exit', done);
      socket.on('close', done);
    });

    server.listen(port, '127.0.0.1', () => {
      console.log(
        `\n⏸  Test paused. In another terminal run:  nc localhost ${port}\n` +
          `   Then type commands, e.g. await page.title()\n` +
          `   Type .exit to continue the test.\n`,
      );
    });
  });
}
