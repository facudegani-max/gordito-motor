import './Hero.css'

/** Portada: solo el texto; debajo vienen directo las unidades. */
export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-titulo">
      <div className="container">
        <h1 className="hero-h" id="hero-titulo">
          Usados reales a precios reales.
          <br />
          <span>Tu forma fácil de comprar.</span>
        </h1>

        <p className="hero-lead">
          Automóviles seleccionados, con su disponibilidad y precio por WhatsApp.
        </p>
      </div>
    </section>
  )
}
