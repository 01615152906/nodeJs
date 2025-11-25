

// stp 1


import http, { IncomingMessage, Server, ServerResponse } from "http";
import path from "path";
import config from "./config";
import  { RouteHandler, routes } from "./helpers/RouteHandler";
import "./routes";
import findDynamicRoute from "./helpers/dynamicRouteHandler";

// function firdDynamicRoute (method: string, url: string){
//     const methodMap = routes.get(method)

//     if(!methodMap) return null;
//     for(const [routePath, handler] of methodMap.entries()){
//         const routePats = routePath.split("/");
//         const urlParts = url.split("/");
//         if(routePats.length !== urlParts.length) continue;
//         const params: any = {};
//         let matched = true;
//         for(let i = 0; i < routePats.length; i ++){
//             if(routePats[i]?.startsWith(":")){
//                params[routePats[i]?.substring(1)!] = urlParts[i];

//             }
//             else if(routePats[i] !== urlParts[i] ){
//                 matched = false;
//                 break;

//             }
//         }

//         if( matched){
//             return {
//                 handler, params
//             }

//         }
//     }
// }


// addRoutes("GET", "/", (req, res) => {
    
// sendJson(res, 200, {
//                 message: "Hello from node js with typescript...",
//                  path: req.url,
//              } );


//         //     res.end(JSON.stringify(
//         //     {
//         //         message: "Hello from node js with typescript...",
//         //         path: req.url,
//         //     }
//         // ))
// })



const server: Server = http.createServer((req: IncomingMessage, res: ServerResponse) =>{
    // console.log("server is running...");

const method = req.method?.toUpperCase() || "";

const path = req.url || "";


const methodMap = routes.get(method)
  
const handler : RouteHandler | undefined= methodMap?.get(path)

if(handler){
handler(req, res);
}

else if (findDynamicRoute(method, path)){
const match = findDynamicRoute(method, path);
(req as any).params = match?.params
match?.handler(req, res);
}





else{
    res.writeHead(404, { "content-type": "application/json"});
    res.end(JSON.stringify({
        success: false,
        message: "Route not found !!!",
        path,
    }))
}



// root route 

    // if(req.url == "/" && req.method == "GET"){
    //      res.writeHead(200, { "content-type": "application/json" });

    //     res.end(JSON.stringify(
    //         {
    //             message: "Hello from node js with typescript...",
    //             path: req.url,
    //         }
    //     ))

    // }
    // health route 
    // if(req.url == "/api" && req.method == "GET"){
    //    res.writeHead(200, { "content-type": "application/json" });

    //     res.end(JSON.stringify(
    //         {
    //             message: "Health status ok ",
    //             path: req.url,
    //         }
    //     ))

    // }

// if( req.url == "/api/users"  && req.method == "POST"){
// // const user = {
// //     id: 1,
// //     name: "alice",
// // };

// //  res.writeHead(200, { "content-type": "application/json" });

// //   res.end(JSON.stringify(user))

// let body = "";

// req.on("data", (chunk) => {
// body += chunk.toString();

// });
// req.on("end", () => {

// try{
// const parseBody = JSON.parse(body);
// // console.log(body)
// console.log(parseBody);
// console.log("catching current chang")
// res.end(JSON.stringify(parseBody));
// }
// catch(err: any){
// console.log(err?.message);
// }



// // const parseBody = JSON.parse(body);
// // // console.log(body)
// // console.log(parseBody)
// // res.end(JSON.stringify(parseBody));
// });

// // res.end(
// //     JSON.stringify({
// //         message: "proccesing..."
// //     })
// // )
// // res.end(body);

// }
     

});

// 1.
    // server.listen(5000, () =>{
    //     console.log(`server is running on port ${5000}`)
    // })

   //  2.

server.listen(config.port, () => {
  console.log(`server is running on port ${config.port}`);
});







