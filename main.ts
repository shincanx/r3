f=require('fs');
[q]=f.globSync('/input/*');f.writeFileSync(`/output/${q.slice(7,-2)}out`,(f.readFileSync(q)+'').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))