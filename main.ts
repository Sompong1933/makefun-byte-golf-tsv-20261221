s=(require('fs').readFileSync(0)+'').split`
`
s.at(-1)||s.pop()
k=r=>(r.split`	`[1]||'').replace(/\d+/g,m=>m.padStart(999,0))
s.sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b))
s.length&&console.log(s.join`
`)