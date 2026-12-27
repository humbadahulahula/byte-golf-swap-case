import{readdirSync as D,readFileSync as F,writeFileSync as G}from"fs"
let[n]=D("/input")
G("/output/"+n.slice(0,-2)+"out",(F("/input/"+n)+"").replace(/[a-zA-Z]/g,c=>c<"a"?c.toLowerCase():c.toUpperCase()))
