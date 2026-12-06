import { spawnSync } from 'node:child_process';
import path from 'node:path';

function run(args:string[]){
  const result=spawnSync('docker',['compose',...args],{stdio:'inherit',cwd:process.cwd()});
  if(result.error) throw result.error;
  if(result.status!==0) throw new Error(`docker compose ${args.join(' ')} exited with status ${result.status}`);
}

async function main(){
  try {
    run(['up','--build','-d','--wait','--wait-timeout','60','app']);
    run(['run','--rm','-T','-e','BASE_URL=http://app:4317/api/products','k6','run','/work/scripts/k6-smoke.js','--summary-export=/work/evidence/k6-summary.json']);
    run(['run','--rm','-T','zap','-t','http://app:4317','-m','1','-I','-r','zap-baseline.html','-J','zap-baseline.json']);
  } finally {
    const down=spawnSync('docker',['compose','down','--remove-orphans'],{stdio:'inherit',cwd:process.cwd()});
    if(down.error) console.error(down.error);
  }
  console.log(`Non-functional evidence saved under ${path.join(process.cwd(),'docs','evidence')}`);
}
main().catch(error=>{console.error(error);process.exitCode=1});
