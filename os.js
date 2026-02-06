const os = require('os');

//info za korisnik
const korisnik = os.userInfo();
console.log(korisnik);


//system uptime-vreme vo sec od posleden restart
console.log(`System uptime is ${os.uptime()} seconds`);


//kreiranje na objekt so povikuvanje na f-cii od OS built-in modulot
const momentalenOS = {
    tip: os.type(),
    izdaden:os.release(),   
    totalMem:os.totalmem(), //totalna memorija vo bajti
    freeMem:os.freemem()    //slobodna memorija vo bajti

}
console.log(momentalenOS);

console.log(os.hostname());

