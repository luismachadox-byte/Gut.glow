let tasaDelDia = 0;

const yogurts = [
    {id : 1, nombre: "Yogurt de fresa", precioUSD: 2, imagen: "./img/Glow21.png"},
    {id : 2, nombre: "Yogurt de durazno", precioUSD: 2, imagen: "./img/Glow21.png"},
    {id : 3, nombre: "Yogurt de mora", precioUSD: 2, imagen: "./img/Glow21.png"},
    {id : 4, nombre: "Yogurt con frutos secos", precioUSD: 2, imagen: "./img/Glow21.png"}
];

const contenedor = document.getElementById("productos");

const generarProductos = (tasaBCV) => {
    const htmlProductos = yogurts.map(producto => {
        const precioVES = producto.precioUSD * tasaBCV;

        return `
        <div id="card">
            <div class="productos">
                <img src="${producto.imagen}" alt="${producto.nombre}" id="imagenProducto">
                <h3>${producto.nombre}</h3>
                <p>Precio: $${producto.precioUSD.toFixed(2)} / ${precioVES.toLocaleString('es-VE', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2}
                )}Bs</p>
                <button onclick="agregarAlCarrito(${producto.id})" id="boton-comprar">Comprar</button>
            </div>
        </div>
        `;
    }).join("");
    
    contenedor.innerHTML = htmlProductos;
};

/*const agregarAlCarrito = (id) => {
    alert(`Producto con ID ${id} agregado al carrito`);
};*/

const agregarAlCarrito = (id) => {
    const producto = yogurts.find(p => p.id === id);
    if (!producto) return;

    // 1. COLOCA TU NÚMERO DE CELULAR AQUÍ (Solo los números locales sin el 15)
    // Ejemplo: Si tu celular es 11 2345-6789, pon "1123456789"
    const celularLocal = "1159714850"; 

    // 2. Construimos el código internacional exacto para Argentina (54 + 9 + tu celular)
    const numeroWhatsApp = "549" + celularLocal;

    // 3. Calcular el precio en bolívares usando la tasa del día
    const tasa = (typeof tasaDelDia !== 'undefined' && tasaDelDia > 0) ? tasaDelDia : 523.67;
    const precioVES = producto.precioUSD * tasa;

    // 4. Crear el mensaje de texto formateado
    const mensaje = `¡Hola! Me interesa comprar el *${producto.nombre}*.\n\n` +
                    `*Detalles del pedido:*\n` +
                    `- Monto: $${producto.precioUSD.toFixed(2)} / ${precioVES.toFixed(2)} Bs.\n\n` +
                    `Escríbeme para coordinar el pago y la entrega.`;

    // 5. Unimos todo usando el enlace correcto que mencionaste (wa.me)
    const enlaceFinal = "https://wa.me/" + numeroWhatsApp + "?text=" + encodeURIComponent(mensaje);
    
    // 6. Redirigir al usuario en una pestaña nueva para resguardar tu web
    window.open(enlaceFinal, '_blank');
};




document.addEventListener("DOMContentLoaded", () => {
    // Usamos la URL que probaste con éxito
    const urlApi = "https://ve.dolarapi.com/v1/dolares/oficial";

    fetch(urlApi)
        .then(respuesta => respuesta.json())
        .then(data => {
            tasaDelDia = data.promedio;
            generarProductos(tasaDelDia);
            // Extrae el 523.675 que viste en tu prueba
            /*const tasaCambio = data.promedio;
            generarProductos(tasaCambio);
            */
        })
        .catch(error => {
            console.warn("Falla de red. Usando tasa de respaldo estática:", error);
            tasaDelDia = 520;
            generarProductos(tasaDelDia); 
        });
});
