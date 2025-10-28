// BERAT IDEAL
const prompt = require ("prompt-sync")({sigint:true})
let tinggi = parseInt(prompt("Masukan Berat Badanmu : "))
let pengurangan1 = tinggi - 100;
let persentase = (10 / tinggi) * 100;
let pengurangan2 = pengurangan1 - persentase;
hasil = pengurangan2.toFixed();
console.log(`${hasil} kg`);