import React, { useState } from 'react';

// Componente para los iconos con efecto de color blanco a amarillo
const SocialIcon = ({ src, alt, href }: { src: string; alt: string; href: string }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: 'block',
        width: '32px',
        height: '32px',
        transition: 'all 0.3s ease-in-out',
        // 1. brightness(0) invert(1) -> convierte cualquier SVG a BLANCO.
        // 2. drop-shadow -> al hacer hover, proyecta una "sombra" amarilla que cubre el icono.
        filter: isHovered 
          ? 'brightness(0) invert(1) drop-shadow(0 32px 0 #fba30c)' 
          : 'brightness(0) invert(1)',
        // Movemos el icono hacia arriba cuando está en hover para "ocultar" el original
        transform: isHovered ? 'translateY(-32px)' : 'translateY(0)',
        overflow: 'hidden'
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img 
        src={src} 
        alt={alt} 
        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
      />
    </a>
  );
};

export default function App() {
  return (
    <div style={{ 
      position: 'fixed', 
      inset: 0, 
      width: '100vw', 
      height: '100vh', 
      backgroundColor: '#050505', 
      color: 'white', 
      fontFamily: "'Staatliches', sans-serif",
      overflow: 'hidden'
    }}>
      
      {/* 1. CÍRCULO AMARILLO */}
      <div style={{ 
        position: 'absolute', right: '10%', top: '50%', transform: 'translateY(-50%)', 
        width: '600px', height: '600px', borderRadius: '50%', 
        background: 'radial-gradient(circle, rgba(251, 163, 12, 0.1) 0%, rgba(0, 0, 0, 0) 70%)',
        border: '1px solid rgba(251, 163, 12, 0.2)', zIndex: 1 
      }} />

      {/* 2. PERSONAJE */}
      <img src="/sweet.png" alt="Ryder" style={{ position: 'absolute', bottom: '0', right: '100px', height: '85vh', zIndex: 10 }} />

      {/* 3. INTERFAZ */}
      <div style={{ position: 'relative', zIndex: 20, width: '100%', height: '100%', padding: '40px 50px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        
        {/* ENCABEZADO */}
        <header style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
          <nav style={{ display: 'flex', gap: '60px', fontSize: '26px', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
            {['Inicio', 'Acerca de', 'Cómo entrar', 'Redes'].map(item => (
              <span key={item} style={{ cursor: 'pointer', transition: '0.3s' }} 
                onMouseOver={(e) => e.currentTarget.style.color = '#fba30c'} 
                onMouseOut={(e) => e.currentTarget.style.color = 'white'}>
                {item}
              </span>
            ))}
          </nav>

          <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }}>
            <SocialIcon src="/tiktok.svg" alt="TikTok" href="#" />
            <SocialIcon src="/discord.svg" alt="Discord" href="#" />
            <SocialIcon src="/instagram.svg" alt="Instagram" href="#" />
          </div>
        </header>

        {/* CONTENIDO PRINCIPAL */}
        <main style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', marginLeft: '10px', marginTop: '-100px' }}>
          <h1 style={{ fontSize: '150px', fontWeight: '900', fontStyle: 'italic', lineHeight: '0.8', margin: 0 }}>
            ROLVEN<br/>
            <span style={{ color: '#fba30c' }}>ROLEPLAY</span>
          </h1>
          <button style={{ 
            marginTop: '50px', width: 'fit-content', padding: '22px 70px', 
            backgroundColor: '#fba30c', color: 'black', fontSize: '32px', fontWeight: 'bold', 
            textTransform: 'uppercase', border: 'none', cursor: 'pointer', transition: '0.3s' 
          }}
          onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'white'; }}
          onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#fba30c'; }}
          >
            Jugar Ahora
          </button>
        </main>

        {/* FOOTER */}
        <footer style={{ fontSize: '20px', textTransform: 'uppercase', letterSpacing: '0.4em', opacity: 0.7 }}>
          ROLVEN ROLEPLAY - SERVIDOR OFICIAL
        </footer>
      </div>
    </div>
  );
}