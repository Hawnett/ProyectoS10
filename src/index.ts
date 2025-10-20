import express, {Request, Response} from "express"
import dotenv from "dotenv"
import bodyParser from "body-parser"

dotenv.config()
const app = express()
const PORT = process.env.PORT

// MIDDLEWARES
app.use(bodyParser.json())
app.use(bodyParser.urlencoded({
    extended : true
}))

app.get("/", function(req : Request, resp : Response){
    resp.send("<h1> Programación Web <h1>")
})

app.get("/ep1/:codigo/:nombre", function(req : Request, resp : Response){
    //Path Parameter
    //http://localhost:5010/ep1/20224973
    resp.send(`Codigo : ${req.params.codigo} Nombre: ${req.params.nombre}`)
})

app.get("/ep2", function(req : Request, resp : Response){
    //Query Parameter
    //http://localhost:5010/ep2?codigo=20224973&nombre=billy
    const codigo = req.query.codigo;
    const nombre = req.query.nombre;
    resp.send(`Codigo : ${codigo} Nombre: ${nombre}`)
})

app.get("/ep3.1", function(req : Request, resp : Response){
    // Devolver formulario http
    resp.send(`
        <form method="GET action ="/ep3.2" >
            <input type="text"/>
            <button type="submit">Enviame</button>
        </form>
    `)
})

app.post("/ep3.2", function(req : Request, resp : Response){
    console.log(req.body)
    resp.send(`<h1>Codigo: ${req.body.codigo}<h1>`)
})


app.listen(PORT , function(){
    console.log("Servidor web iniciado.")
})

