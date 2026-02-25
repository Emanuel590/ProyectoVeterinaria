type Servicio =
{
    nombre : string 

    
}

interface ServicioResponse extends Servicio
{
    servicioID : number 
    estado : string

}

interface ServicioRequest extends Servicio
{
    EstadoID : number

}