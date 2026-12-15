import path from 'node:path';
import process from 'node:process';
import { APP_DATA_DIR_NAME } from './paths.js';

export function resolveNodeAppDataDir(): string {
  if (process.platform === 'darwin') {
    return path.join(
      process.env.HOME ?? '',
      'Library',
      'Application Support',
      APP_DATA_DIR_NAME,
    );
  }

  if (process.platform === 'win32') {
    return path.join(
      process.env.APPDATA ?? path.join(process.env.USERPROFILE ?? '', 'AppData', 'Roaming'),
      APP_DATA_DIR_NAME,
    );
  }

  return path.join(
    process.env.XDG_DATA_HOME ?? path.join(process.env.HOME ?? '', '.local', 'share'),
    APP_DATA_DIR_NAME,
  );
}
