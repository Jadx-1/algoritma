// BELUM DIUBAH SATUANNYA
const prompt = require ("prompt-sync")({sigint:true})
let jarak = Number(prompt("Input Jarak dalam cm: "));
km       = parseInt(jarak/100000)
sisa1    = jarak % 100000
m        = parseInt(jarak/100)
sisa2    = jarak % 100
console.log(`jarak yang ditempuh ${jarak}cm, ${km}km, ${m}m`)