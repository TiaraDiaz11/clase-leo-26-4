const productos = [
  { id: 1, nombre: "Manzana", precio: 500 }, 
  { id: 2, nombre: "Banana", precio: 300 },
  { id: 3, nombre: "Sandia", precio: 400 },
  { id: 4, nombre: "Pera", precio: 450 },
  { id: 5, nombre: "Uva", precio: 600 }
]; 

const contenedor = document.getElementById("productos");
const input = document.getElementById("buscador");
const btn = document.getElementById("btnBuscar");

const renderizar = (lista) => {
  const productosHTML = lista.map(producto => ` 
    <div>
      <h3>${producto.nombre}</h3>
      <p>Precio: $${producto.precio}</p>
    </div>
  `);

  contenedor.innerHTML = productosHTML.join("");
};

renderizar(productos);

btn.onclick = () => {
  const texto = input.value.toLowerCase();

  const filtrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(texto)
  );

  renderizar(filtrados);
};

btnReset.onclick = () => {
  renderizar(productos);
};