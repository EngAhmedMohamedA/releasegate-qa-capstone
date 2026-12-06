import { app, db } from '../src/server';
import { spawn } from 'node:child_process';
import path from 'node:path';
import type { Server } from 'node:http';

process.env.PROMPTFOO_DISABLE_TELEMETRY='1';
async function main(){
  const server:Server=await new Promise((resolve,reject)=>{const s=app.listen(4317,'127.0.0.1',()=>resolve(s));s.once('error',reject)});
  try {
    const cli=path.resolve('node_modules/promptfoo/dist/src/entrypoint.js');
    const child=spawn(process.execPath,[cli,'eval','-c','llm-evals/promptfooconfig.yaml','--no-cache','--output','llm-evals/results.json'],{stdio:'inherit',env:process.env});
    process.exitCode=await new Promise<number| null>((resolve,reject)=>{child.once('error',reject);child.once('exit',resolve)})??1;
  } finally {
    await new Promise<void>((resolve,reject)=>server.close(error=>error?reject(error):resolve()));
    db.close();
  }
}
main().catch(error=>{console.error(error);process.exitCode=1});
