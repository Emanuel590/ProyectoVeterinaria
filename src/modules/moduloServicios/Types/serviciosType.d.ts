type Servicio =
{
    nombre : string 
    precio : number
    
}

interface ServicioResponse extends Servicio
{
    servicioID : number 
    estado : string

}

interface ServicioRequest extends Servicio
{
    estadoID : number

}