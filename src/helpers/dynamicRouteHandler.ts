import { routes } from "./RouteHandler";

function findDynamicRoute (method: string, url: string){
    const methodMap = routes.get(method)

    if(!methodMap) return null;
    for(const [routePath, handler] of methodMap.entries()){
        const routePats = routePath.split("/");
        const urlParts = url.split("/");
        if(routePats.length !== urlParts.length) continue;
        const params: any = {};
        let matched = true;
        for(let i = 0; i < routePats.length; i ++){
            if(routePats[i]?.startsWith(":")){
               params[routePats[i]?.substring(1)!] = urlParts[i];

            }
            else if(routePats[i] !== urlParts[i] ){
                matched = false;
                break;

            }
        }

        if( matched){
            return {
                handler, params
            }

        }
    }
}

export default findDynamicRoute;