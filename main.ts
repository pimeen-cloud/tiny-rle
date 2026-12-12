import r from'fs';r.readFileSync(0,'utf8').match(/\S+/g).slice(1).map(x=>console.log(x.replace(/(.)\1*/g,(m,c)=>m.length+c)))
