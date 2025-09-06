'use client'

import Link from "next/link"


export default function Navbar(){
return(
    <nav style={{
         backgroundColor: '#282c34',
         padding: '15px',
         display: 'flex',
         justifyContent: 'space-around',
    }}>
    
    <Link href="/" style={{color: 'white', textDecoration: 'none'}}>Inicio</Link>
    
    <Link href="/Lista" style={{color: 'white', textDecoration: 'none'}}>Listas basicas</Link>
    
    <Link href="/productos" style={{color: 'white', textDecoration: 'none'}}>Productos Api</Link>
    </nav>
);





}