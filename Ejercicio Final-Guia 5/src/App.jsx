import './App.css'


function StarBackground() {
  return (
    <div className="star-background">
      <div className="stars-small"></div>
      <div className="stars-medium"></div>
      <div className="stars-large"></div>
      <div className="shooting-stars"></div>
    </div>
  );
}


function Cientifico({ nombre, profesion, premios, descubrio, imagen }) {
  return (
    <div className="cientifico-card">
      <div className="cientifico-image-container">
        <img 
          src={imagen} 
          alt={nombre}
          className="cientifico-image"
        />
        <div className="image-overlay"></div>
      </div>
      <div className="cientifico-header">
        <h2>{nombre}</h2>
      </div>
      <div className="cientifico-content">
        <div className="cientifico-info">
          <p><strong>Profesión:</strong> {profesion}</p>
          <p><strong>Premios:</strong> {premios}</p>
          <p><strong>Descubrió:</strong> {descubrio}</p>
        </div>
      </div>
    </div>
  );
}


function App() {
 
  const cientificos = [
    {
      id: 1,
      nombre: "Maria Skłodowska-Curie",
      profesion: "Física y química",
      premios: "4 (Premio Nobel de Física, Premio Nobel de Química, Medalla Davy, Medalla Matteucci)",
      descubrio: "Polonio (elemento químico)",
      imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Marie_Curie_c._1920s.jpg/300px-Marie_Curie_c._1920s.jpg"
    },
    {
      id: 2,
      nombre: "Katsuko Saruhashi",
      profesion: "Geoquímica",
      premios: "2 (Premio Miyake de geoquímica, Premio Tanaka)",
      descubrio: "Un método para medir el dióxido de carbono en el agua de mar",
      imagen: "https://mujeresconciencia.com/app/uploads/2017/03/ksaru.jpg"
    },
    {
      id: 3,
      nombre: "Albert Einstein",
      profesion: "Físico teórico",
      premios: "Premio Nobel de Física (1921), Medalla Copley, Medalla Max Planck",
      descubrio: "Teoría de la Relatividad",
      imagen: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Albert_Einstein_Head.jpg/300px-Albert_Einstein_Head.jpg"
    }
  ];

  return (
    <div className="App">
      <StarBackground />
      <header className="app-header">
        <h1>Científicos Notables</h1>
        <p>Descubre las contribuciones de grandes mentes científicas</p>
      </header>

      <main className="cientificos-container">
        {cientificos.map(cientifico => (
          <Cientifico
            key={cientifico.id}
            nombre={cientifico.nombre}
            profesion={cientifico.profesion}
            premios={cientifico.premios}
            descubrio={cientifico.descubrio}
            imagen={cientifico.imagen}
          />
        ))}
      </main>

      <footer className="app-footer">
        <p>Ejercicio Final - Guía 5 - Programación Web</p>
      </footer>
    </div>
  );
}

export default App