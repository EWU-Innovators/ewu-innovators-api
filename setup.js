import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const require = createRequire(import.meta.url);

const run = (command) => {
  console.log(`\n> ${command}`);
  execSync(command, {
    stdio: 'inherit',
    env: {
      ...process.env,
      npm_config_cache: '/tmp/.npm-cache',
    },
  });
};

try {
  console.log('1/2 Installing production dependencies...');
  run(
    'npm install --omit=dev --legacy-peer-deps --no-audit --no-fund --cache /tmp/.npm-cache',
  );

  const prismaConfig = resolve('prisma7.config.ts');
  const prismaCmd = existsSync(prismaConfig)
    ? 'npx --yes prisma@7.10.1 generate --config prisma7.config.ts'
    : 'npx --yes prisma@7.10.1 generate';

  console.log('2/2 Generating Prisma Client...');
  run(prismaCmd);

  console.log('\nALL DONE!');
} catch (err) {
  console.error('\nSETUP FAILED:', err?.message ?? err);
  process.exit(1);
}
