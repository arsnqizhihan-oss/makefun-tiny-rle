r=require('fs'),i=r.readdirSync('/input')[0],s=r.readFileSync('/input/'+i)+''
s=s.slice(s.indexOf('\n')+1).replace(/(.)\1*/g,(m,c)=>m.length+c)
r.writeFileSync('/output/'+i.slice(0,-2)+'out',s)
