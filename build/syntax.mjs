import fs from 'fs';
const s=fs.readFileSync(process.argv[2],'utf8');
const re=/<script>([\s\S]*?)<\/script>/g;let m,i=0;
while((m=re.exec(s))){i++;try{new Function(m[1]);console.log('script',i,'ok',m[1].length)}catch(e){try{new Function('return (async()=>{'+m[1]+'})')}catch(e2){console.log('script',i,'ERR',e.message)}}}
