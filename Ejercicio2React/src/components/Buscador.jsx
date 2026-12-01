

/**
 * Estamos creando un input que cada vez que se cambia le estamos haciendo una función
 * el e.target.value es el texto de ahora mismo en el texto
 * @param {*} param0 
 * @returns 
 */
export function Buscador({ onBuscar }) {
  return (
    <input
      type="text"
      placeholder="Buscar por título..."
      onChange={(e) => onBuscar(e.target.value)}
    />
  );
}