// Partial: menu lateral de "Mi cuenta" (igual que el de mevoydeviaje.com/customer/info).
// Se incluye con <script src="shared/account/_accountNav.js" data-active="info|orders">
// y marca como activa la opcion indicada. En desktop es una tarjeta lateral sticky; en
// mobile/tablet las opciones pasan a una fila de chips con scroll horizontal (.account-nav).
// Solo "Informacion del cliente" y "Ordenes" tienen pagina en la replica; el resto queda en "#".
(function () {
    var activo = document.currentScript.dataset.active;
    var items = [
        { key: 'info', href: 'CustomerInfo.html', icon: 'i-customer-info', text: 'Información del cliente' },
        { key: 'addresses', href: '#', icon: 'i-customer-addresses', text: 'Direcciones' },
        { key: 'orders', href: 'OrderHistory.html', icon: 'i-customer-orders', text: 'Órdenes' },
        { key: 'recurring', href: '#', icon: 'i-customer-recurring-payments', text: 'Pagos recurrentes' },
        { key: 'password', href: '#', icon: 'i-change-password', text: 'Cambiar contraseña' },
        { key: 'avatar', href: '#', icon: 'i-customer-avatar', text: 'Avatar' }
    ];

    document.write(`
<aside class="account-nav lg:sticky top-3 lg:as-l">
    <div class="account-nav-perfil flex-r ai-c gap-3 py-4 lg:p-4">
        <span class="account-nav-avatar flex-r ai-c jc-c size-11 border-r-20 text-4.5 c-scale-500">
            <svg class="bs-icon m-0"><use xlink:href="#i-user"></use></svg>
        </span>
        <span class="flex-c">
            <b>Admin Smith</b>
            <a class="text-3 c-scale-500" href="CustomerInfo.html">Mi cuenta</a>
        </span>
    </div>
    <ul class="account-nav-lista flex-r lg:flex-c gap-2 pb-3 lg:p-4">
        ${items.map(function (i) {
            var esActivo = i.key === activo;
            return `<li><a class="flex-r ai-c gap-2${esActivo ? ' activo' : ''}" href="${i.href}"${esActivo ? ' aria-current="page"' : ''}>
            <svg class="bs-icon m-0 text-4"><use xlink:href="#${i.icon}"></use></svg><span>${i.text}</span></a></li>`;
        }).join('\n        ')}
    </ul>
</aside>
`);

    // En mobile la fila de chips arranca al inicio: la desplaza para que la opcion activa
    // se vea (ej. "Ordenes" quedaria oculta a la derecha). En desktop no hay scroll: no hace nada.
    // (document.write aun no crea el <aside> mientras corre este script: se espera al DOM)
    document.addEventListener('DOMContentLoaded', function () {
        var lista = document.querySelector('.account-nav-lista');
        var actual = lista.querySelector('.activo');
        if (actual) lista.scrollLeft = actual.parentElement.offsetLeft - lista.offsetLeft;
    });
})();
