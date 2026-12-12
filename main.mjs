import f from'fs';for(let s=(f.readFileSync(0)+'').split`
`,i=0;i++<s[0];)console.log(s[i].replace(/(.)\1*/g,(m,c)=>m.length+c))