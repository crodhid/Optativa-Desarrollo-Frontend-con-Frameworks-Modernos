// Recuadro reutilizable con título.
// "children" es todo lo que se escribe entre <Caja> y </Caja>.
export function Caja({ titulo, children }) {
  return (
    <section style={{ border: "1px solid black", padding: "1rem", margin: "1rem 0" }}>
      <h2>{titulo}</h2>
      {children}
    </section>
  )
}