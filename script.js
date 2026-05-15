const data = {
    office: {
        title: "Microsoft Office",
        img: "https://img.icons8.com/color/144/microsoft-office-2019.png",
        wa: "529384017541", // Tu número configurado
        versions: [
            {
                id: "365",
                label: "Office 365",
                price: "$159 MXN",
                info: "La versión más completa basada en suscripción. Siempre actualizada con las últimas funciones de Microsoft.",
                list: ["Uso en 5 dispositivos a la vez", "1 TB de espacio en OneDrive", "Word, Excel, PowerPoint, Outlook", "Válido por 12 meses"]
            },
            {
                id: "2021",
                label: "Office 2021",
                price: "$190 MXN",
                info: "Licencia permanente Pro Plus. Ideal para quienes no quieren pagar mensualidades y prefieren un solo pago.",
                list: ["Activación de por vida", "Versión Professional Plus", "Sin cargos recurrentes", "Instalación en 1 PC"]
            },
            {
                id: "2019",
                label: "Office 2019",
                price: "$200 MXN",
                info: "Versión clásica y ultra estable. Ideal para equipos con requisitos estándar.",
                list: ["Pago único", "Paquete completo de oficina", "Soporte para Windows 10 y 11", "Clave Retail original"]
            }
        ]
    },
    windows: {
        title: "Windows OS",
        img: "https://img.icons8.com/color/144/windows-11.png",
        wa: "529384017541",
        versions: [
            {
                id: "11",
                label: "Windows 11",
                price: "$200 MXN",
                info: "El sistema operativo más reciente de Microsoft con una interfaz moderna y mejoras en rendimiento.",
                list: ["Licencia Retail permanente", "Versión Pro", "Actualizaciones de seguridad", "Mejora en multitarea"]
            },
            {
                id: "10",
                label: "Windows 10",
                price: "$190 MXN",
                info: "Estabilidad y compatibilidad máxima. Ideal para trabajo pesado y gaming clásico.",
                list: ["Clave original de por vida", "Soporte completo", "Actualizable a Windows 11", "Activacion Digital"]
            }
        ]
    }
};

let currentProduct = null;

function openDetail(key) {
    currentProduct = data[key];
    document.getElementById('det-title').innerText = currentProduct.title;
    document.getElementById('det-img').src = currentProduct.img;

    // Generar botones de versión (Office 365, 2021, etc)
    const selector = document.getElementById('version-selector');
    selector.innerHTML = currentProduct.versions.map((v, index) => 
        `<button class="v-btn ${index === 0 ? 'active' : ''}" onclick="updateVersion(${index}, this)">${v.label}</button>`
    ).join('');

    // Iniciar con la primera versión (365 o Win 11)
    updateVersion(0);

    document.getElementById('catalog').classList.add('hidden');
    document.getElementById('detail-view').classList.remove('hidden');
    window.scrollTo(0, 0);
}

function updateVersion(index, btnElement = null) {
    const version = currentProduct.versions[index];
    
    // Actualizar Precio e Info
    document.getElementById('det-price').innerText = version.price;
    document.getElementById('det-text').innerText = version.info;
    
    // Actualizar Lista de características
    const list = document.getElementById('det-list');
    list.innerHTML = version.list.map(item => `<li>${item}</li>`).join('');

    // Actualizar Botón WhatsApp con mensaje específico
    const message = `Hola Itzá, me interesa adquirir la licencia de ${currentProduct.title} versión ${version.label}`;
    document.getElementById('wa-btn').href = `https://wa.me/${currentProduct.wa}?text=${encodeURIComponent(message)}`;

    // Estilo visual del botón seleccionado
    if(btnElement) {
        document.querySelectorAll('.v-btn').forEach(b => b.classList.remove('active'));
        btnElement.classList.add('active');
    }
}

function closeDetail() {
    document.getElementById('detail-view').classList.add('hidden');
    document.getElementById('catalog').classList.remove('hidden');
}
function closeDetail() {
    document.getElementById('detail-view').classList.add('hidden');
    document.getElementById('catalog').classList.remove('hidden');
}