const flip=(a,i)=>[...a.slice(0,i+2).reverse(),...a.slice(i+2)]
const start=l=>({a:[[2,1,0],[1,0,2,1],[1,2,0,1,2]][l].reduce(flip,[1,2,3,4]),n:l+3})
const step=(s,i)=>({a:flip(s.a,i),n:s.n-1})
const labels=()=>['Flip 2','Flip 3','Flip 4']
const won=s=>s.a.join('')==='1234'
const lost=s=>!s.n&&!won(s)
const status=s=>won(s)?'Ready for the chimney!':lost(s)?'Tangled again. Try a different first flip.':s.a.join('  ·  ')+'     /     '+s.n+' flips left'

export {start,step,won,lost,status,labels}
