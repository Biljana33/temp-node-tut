const file = require(`fs`);

//SYNC
/* file1 = file.readFileSync(`./vezbi/prv_fajl.txt`,`utf8`)
file2= file.readFileSync('./vezbi/vtor_fajl.txt','utf8')
console.log(file1);
console.log(file2);


file.writeFileSync('./vezbi/rezultat.txt', `Ova e rezultatot: ${file1} i ${file2}`, {encoding:'utf8',flag:`a`}) */

//ASYNC
file.readFile('./vezbi/prv_fajl.txt','utf8',(error,rezultat)=>{
    if(error){
        console.log(error)
        return;
    }
    const file1 = rezultat;

    file.readFile('./vezbi/vtor_fajl.txt','utf8',(error,rezultat)=>{
        if(error){
            console.log(error)
            return;
        }
        const file2 = rezultat;
    

    file.writeFile('./vezbi/asinhron_rezultat.txt',`Ova e rezultatot od asinhron karakter : ${file1} i ${file2}`,{encoding:'utf8',flag:'a'}, (error,rezultat)=>{
        if(error){
            console.log(error)
            return; 
        }
        console.log(rezultat);
    })
 })
})