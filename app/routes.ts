import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/index.tsx"),
    route("conceptosProgramacionWeb", "routes/conceptosProgramacionWeb.tsx"),
    route("lenguajesHtmlCss", "routes/lenguajesHtmlCss.tsx"),
    route("paginaDinamicaJava", "routes/paginaDinamicaJava.tsx"),
    route("frontend", "routes/frontend.tsx"),
    route ("backend", "routes/backend.tsx"),
    route("autenticacionAutorizacion", "routes/autenticacionAutorizacion.tsx")

] satisfies RouteConfig;
