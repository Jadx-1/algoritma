
const prompt = require("prompt-sync")({ sigint: true });
let jumlahPenumpang =prompt("") ;
let jumlahminibus =prompt("") ;

jumlahMinibus = jumlahPenumpang % 2;
if (jumlahMinibus == 1){
    jumlahMinibus +=1
} else if (jumlahMnibus == 0){
        jumlahMinibus +=2
}
console.log(jumlahMinibus)