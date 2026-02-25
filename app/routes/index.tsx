import type { MetaFunction } from "react-router";
import Home from "./home"

export const meta: MetaFunction = () => {
  return [
    { title: "Página Principal del Proyecto de Programación IV" },
    { name: "description", content: "Contenido principal del proyecto de progra IV" },
    { name: "author", content: "Andrey Gerardo Solís Carvajal" }
  ];
};

export default function Index() {
  return (
    <body>
      <Home />
    </body>
  );
}