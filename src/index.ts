import server from "./server"
import colors from "colors"
import dotenv from "dotenv";

dotenv.config({ debug: true });
const port = process.env.PORT || 4000
server.listen(port, () => {
    console.log(colors.magenta.bold(`Rest API en el puerto ${port}....`))
})