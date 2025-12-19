import { DataSource } from 'typeorm';
import { MongoClient } from 'mongodb';
import * as process from 'node:process';
import * as fs from 'node:fs';
import * as path from 'node:path';

function readPkgVersion(pkgName: string): string {
  try {
    const pkgPath = require.resolve(`${pkgName}/package.json`);
    const pkgJson = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
    return pkgJson.version;
  } catch {
    return 'unknown';
  }
}

export async function logVersions(dataSource: DataSource) {
  console.log('🔍 Application Versions');
  console.log('-----------------------');

  // Node.js
  console.log(`🟢 Node.js: ${process.version}`);

  // TypeORM
  console.log(`📦 TypeORM: ${readPkgVersion('typeorm')}`);

  // MongoDB driver
  console.log(`📦 MongoDB Driver: ${readPkgVersion('mongodb')}`);

  // MongoDB server
  if (dataSource.options.type === 'mongodb') {
    try {
      const opts = dataSource.options as any;

      const uri =
        opts.url ??
        `mongodb://${opts.username ? `${opts.username}:${opts.password}@` : ''}${opts.host ?? 'localhost'}:${opts.port ?? 27017}`;

      const client = new MongoClient(uri, {
        authSource: opts.authSource,
        tls: opts.ssl,
      });

      await client.connect();

      const info = await client.db(opts.database).admin().buildInfo();

      console.log(`🗄️  MongoDB Server: ${info.version}`);

      await client.close();
    } catch {
      console.log('🗄️  MongoDB Server: unable to fetch version');
    }
  }

  console.log('-----------------------\n');
}
