const prompt = require("prompt-sync")({ sigint: true });
let jarak = Number(prompt("Input Jarak dalam cm: "));
km       = parseInt(jarak/100000)
sisa1    = jarak % 100000
m        = parseInt(jarak/100)
sisa2    = jarak % 100




console.log(`maka jarak yang ditempuh ${jarak}cm, ${km}km, ${m}m`)

// cm ke km bagi 100000
// cm ke m bagi 1000

























            // soal 9 
// meter ke kaki kali 30.48
// meter ke yard kali 0.9144
// meter ke inchi kali 2.54