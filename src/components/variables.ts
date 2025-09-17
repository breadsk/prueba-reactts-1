
const firstName:string = "Nicolas"
const lastName:string = "Caceres"

interface persona{
    rut:string,
    nombre:string,
    edad:number
}

let edad = 42
edad = 43

const persona2:persona = {
    rut:"1-9",
    nombre:"Nicolas",
    edad:42
}

console.log(`El nombre es: ${firstName} ${lastName} y la edad es de: ${edad}`);
console.log(persona2)

