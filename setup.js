const { execSync } = require('child_process');
try {
  console.log('Installing packages...');
  console.log(
    execSync(
      'npm install --omit=dev --legacy-peer-deps --cache /tmp/.npm-cache',
      { encoding: 'utf8' },
    ),
  );
  console.log('Generating Prisma...');
  console.log(
    execSync('npx prisma generate --config prisma7.config.ts', {
      encoding: 'utf8',
    }),
  );
  console.log('ALL DONE!');
} catch (err) {
  console.error('ERROR:', err.stdout, err.stderr);
}
