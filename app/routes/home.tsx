import Header from "../components/header";
import Footer from "../components/footer";
import type { MetaFunction } from "react-router";

export const meta: MetaFunction = () => {
  return [
    { title: "Página Principal del Proyecto de Programación IV" },
    { name: "description", content: "Contenido principal del proyecto de progra IV" },
    { name: "author", content: "Andrey Gerardo Solís Carvajal" }
  ];
}

export default function Home() {
  return (
    <>
        <div className="app-container">
          <Header />
          <main className="main-content">Página principal</main>
          <Footer />
        </div>
        
    </>
  );
}
