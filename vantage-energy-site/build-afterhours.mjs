import { cpSync, rmSync } from 'node:fs';

const output = new URL('./dist/', import.meta.url);
const source = new URL('./afterhours/public/', import.meta.url);
rmSync(output, { recursive: true, force: true });
cpSync(source, output, { recursive: true });
