import http from "node:http"

import { jsonHandler } from "./middlewares/jsonHandler.js"
import { routesHandler } from "./middlewares/routesHandler.js"


async function listerner(request, response) {
   await jsonHandler(request, response)
   routesHandler(request, response)
}

http.createServer(listerner).listen(3333)