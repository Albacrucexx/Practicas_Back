import axios from "axios";


axios.get("https://rickandmortyapi.com/api/character/2").then((res)=>{
  console.log(res.data);
})

const getCharacter= async (id: number) =>{
    const res = await axios.get('https://rickandmortyapi.com/api/character/$(id)');
    return res.data;
}
const getCharacterClassic = (id:number) => {
    return axios.get ('https://rickandmortyapi.com/api/character/$(id)').then ((res)=>{
        return res.data;
    });
}
console.log(await getCharacterClassic(1));
console.log(await getCharacterClassic(2));
console.log(await getCharacterClassic(3));
console.log(await getCharacterClassic(4));
console.log(await getCharacterClassic(5));

getCharacterClassic(1).then((char)=>{
    console.log(char);
        getCharacterClassic(2).then((char)=>{
         console.log(char);
            getCharacterClassic(3).then((char)=>{
            console.log(char);
                getCharacterClassic(4).then((char)=>{
                console.log(char);
                    getCharacterClassic(5).then((char)=>{
                    console.log(char);
                    })
                })
            })
        })
})

//console.log(getCharacter(1))

const getCharacterProper = async (ids:number[]) =>{
    try{
      //  const chars = ids.forEach(async(id)=>{
        //    const personaje (await axios.get ('https://rickandmortyapi.com/api/character/$(id)')).data;
          //  console.log(personaje)
        // });



    }catch(err){
        if(axios.isAxiosError(err)){
            console.log("Error en la petición: " +err.message)
        }else{
            console.log("Error general:" +err)
        }
    }
};

console.log(await getCharacterProper([1,2,3]));




