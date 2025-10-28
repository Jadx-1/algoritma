// PERBANDINGAN UANG
const prompt = require ("prompt-sync")({sigint: true});
let rp = parseInt(prompt("Berapa Uang Yang Kamu Punya? : "))
let uang =""


let ribuan = parseInt (rp / 1000);
let sisa1   = rp % 1000;
let ratusan = parseInt (sisa1/ 100);
let sisa2   = sisa1 % 100;
let puluhan = sisa2;

console.log("Maka Uang yang kamu punya")
console.log(`\tsetara dengan ${ribuan} buah Rp1000\n\t
            ${ratusan} buah Rp100\n\t
            dan ${puluhan} buah Rp10
`);

