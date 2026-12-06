import { app } from '../src/server';
import type { Server } from 'node:http';

export default async function globalSetup(){
  const server: Server = await new Promise((resolve,reject)=>{
    const instance=app.listen(4317,'127.0.0.1',()=>resolve(instance));
    instance.once('error',reject);
  });
  return async()=>new Promise<void>((resolve,reject)=>server.close(error=>error?reject(error):resolve()));
}
