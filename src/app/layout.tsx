import Navbar from '@/components/Navbar'
import './globals.css';
import { ReactNode } from "react";

//TODO: crear el archivo con estilos predeterminados para el proyecto

export const metadata = {
  title: 'Clase Listas y Renderizado',
  description: 'Aprendiendo React con Next.js',
};

// Opcion 1: tipar el children
interface RootLayoutProps {
  children: ReactNode;
}


/*

-> funcion sin tipar
funcion sin suma (a,b){
return a + b 
}

-> funcion tipada
funcion suma (a: number, b:number): number{
return a + b
}

componente padre -> (props tipados) -> componente Hijo

*/


export default function RootLayout({children}: RootLayoutProps) {
  return(
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
