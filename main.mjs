import f from'fs';
console.log(f.readFileSync(0,'utf8').replace(/.*\n/,'').trim().replace(/(.)\1*/g,m=>m.length+m[0]))
