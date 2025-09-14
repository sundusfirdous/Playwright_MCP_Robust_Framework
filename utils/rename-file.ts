import fs from 'fs';
import path from 'path';

export function renameFile(oldPath: string, newPath: string): Promise<void> {
  return new Promise((resolve, reject) => {
    fs.rename(path.resolve(oldPath), path.resolve(newPath), (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}
