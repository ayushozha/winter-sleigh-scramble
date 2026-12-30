const repeat=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
const dot=(x,y,r,col,stroke='none',w=3)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'"/>'
const rect=(x,y,w,h,col,r=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+col+'"/>'
const path=(d,col,stroke='none',w=3)=>'<path d="'+d+'" fill="'+col+'" stroke="'+stroke+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>'
const txt=(s,x,y,n,col)=>'<text x="'+x+'" y="'+y+'" font-size="'+n+'" text-anchor="middle" font-family="Trebuchet MS,Arial,sans-serif" font-weight="900" fill="'+col+'">'+s+'</text>'
const at=(x,y,art,r=0,k=1)=>'<g transform="translate('+x+' '+y+') rotate('+r+') scale('+k+')">'+art+'</g>'
const sky=(c,d)=>'<defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="'+c+'"/><stop offset="1" stop-color="'+d+'"/></linearGradient></defs>'+rect(0,0,700,520,'url(#sky)')
const stars=(n,col,depth=510)=>repeat(n,i=>dot((i*317.37)%704,(i*i*72.3+44)%depth,.9+i%3,col))


function scene(s){
 const dark='#062a2b',cream='#fff4cf',gold='#ffc03c'
 return sky('#10393c','#6bb696')+dot(544,108,76,cream)+repeat(14,i=>at(i*60,409,path('M-100 0L0 -220 100 0Z',i%2?'#285f4c':'#327e5f'),0,1+i%4*.2))+stars(92,cream,436)+path('M0 449Q441 401 700 458V520H0',cream)+at(350,349,path('M-270 73H266Q326 72 326 25','none',gold,13)+path('M-210 63L-180 11M169 11L207 64','none',dark,17)+path('M-320 -109Q-268 -74 -267 -19H234Q281 -22 293 -89Q346 -42 254 30H-242Z','#c83231',dark,7)+repeat(4,i=>at(-190+i*127,-127,rect(-57,-37,116,144,['#e3442c','#4fc29e',gold,'#d99ae1'][s.a[i]-1],7)+rect(-11,-37,23,144,cream)+rect(-58,-5,118,15,cream)+path('M0-37Q-59-88-50-48Q-47-37 0-37Q57-95 49-57Q48-39 0-37',gold,dark,5)+dot(0,44,39,dark)+txt(s.a[i],0,63,54,cream)))+repeat(7,i=>dot(-185+i*62,6,7,gold)),(s.a[0]-1)*4)+txt('NORTH POLE',182,86,32,cream)
}

export {scene}
