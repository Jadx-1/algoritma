const prompt = require("prompt-sync")({ sigint: true });
let jamMasuk = prompt("Masukan Jam Masuk dengan format (xy:qw): ")
let jamKeluar = prompt("Masukan jam keluar : ")
let [hh, mm] = jamMasuk.split(":");
let [hh2, mm2] = jamKeluar.split(":");

let jam = parseInt(hh, 10);
let menit = parseInt(mm, 10);

let jam2 = parseInt(hh2, 10);
let menit2 = parseInt(mm2, 10);

let gbmenit1 =0
let gbmenit2 =0

console.log("Lama Menit")
if (menit < menit1){
   gbmenit1 = menit1 - menit
   console.log(`lama menit ${gbmenit1}`)
} else if (menit > menit1){
    gbmenit2 = (12 - jamMasuk) + jamKeluar
       console.log(`lama menit ${gbmenit2}`)
}

