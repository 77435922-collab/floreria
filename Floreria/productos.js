

document.addEventListener('DOMContentLoaded', function() {

    const flores = [
        { id: 1, nombre: "Rosas Premium", precio: 60, img: "https://picsum.photos/id/1015/600/400", descripcion: "Ramo de 12 rosas rojas premium. Perfecto para expresar amor y elegancia." },
        { id: 2, nombre: "Orquídeas", precio: 70, img: "https://picsum.photos/id/201/600/400", descripcion: "Hermosas orquídeas blancas en maceta. Duraderas y sofisticadas." },
        { id: 3, nombre: "Lirios", precio: 55, img: "https://picsum.photos/id/133/600/400", descripcion: "Ramo elegante de lirios blancos con follaje natural." },
        { id: 4, nombre: "Tulipanes", precio: 45, img: "https://picsum.photos/id/180/600/400", descripcion: "Coloridos tulipanes frescos. Ideal para alegrar cualquier espacio." },
        { id: 5, nombre: "Girasoles", precio: 50, img: "https://picsum.photos/id/251/600/400", descripcion: "Ramo de girasoles radiantes. Simboliza alegría y vitalidad." }
    ];

    const contenedor = document.getElementById("productos-container");

    flores.forEach(flor => {
        const cardHTML = `
            <div class="product-card">
                <img src="${flor.img}" alt="${flor.nombre}">
                <h3>${flor.nombre}</h3>
                <div class="price">S/ ${flor.precio}.00</div>
                <button class="buy-btn" onclick="verDetalle(${flor.id})">
                    Comprar
                </button>
            </div>
        `;
        contenedor.innerHTML += cardHTML;
    });

});


function verDetalle(id) {
 
    window.location.href = `detalle.html?id=${id}`;
}




const productos = [
    { id: 1, nombre: "Rosas Premium", precio: 60, img: "https://picsum.photos/id/1015/800/600" },
    { id: 2, nombre: "Orquídeas", precio: 70, img: "https://picsum.photos/id/201/800/600" },
    { id: 3, nombre: "Lirios", precio: 55, img: "https://picsum.photos/id/133/800/600" }
];


const contenedor = document.getElementById('contenedor-flores');


productos.forEach(flor => {

    contenedor.innerHTML += `
        <div class="tarjeta-producto">
            <img src="${flor.img}" style="width:100%; border-radius:10px;">
            <h3>${flor.nombre}</h3>
            <p>S/ ${flor.precio}.00</p>
            <button onclick="verDetalle(${flor.id})">Ver detalle</button>
        </div>
    `;
});


function verDetalle(id) {
    window.location.href = `detalle.html?id=${id}`;
}