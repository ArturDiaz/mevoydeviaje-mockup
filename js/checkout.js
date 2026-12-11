// Checkout (pages/Checkout.html, paso 4 "Pagar y finalizar"), igual que
// mevoydeviaje.com/order/checkout. No hay backend: todo es estado de la pagina.
// - Los 2 pasos de arriba (medio de pago / terminos) pasan a "done" al completarse,
//   y "Pagar" (desktop y barra mobile) solo se habilita con ambos completos.
// - El formulario de tarjeta solo se muestra con "Tarjeta" elegida.
// - "Quitar" saca el item y recalcula sub-total y total.
// - En mobile/tablet el "Detalle de pago" se despliega desde la barra fija inferior.
(function () {
    const form = document.getElementById('checkoutForm');
    if (!form) return;

    const fmt = (n) => `$${n.toFixed(2)}`;
    const step = (name) => document.querySelector(`.checkout-step[data-step="${name}"]`);
    const cardForm = form.querySelector('[data-card-form]');
    const terms = form.querySelector('[name="termsOfService"]');
    const toggle = document.querySelector('.checkout-mobile-toggle');
    const detalle = document.getElementById('checkout-mobile-detalle');

    const setStep = (name, done) => {
        const li = step(name);
        li.dataset.state = done ? 'done' : 'pending';
        li.querySelector('.checkout-step-mark').innerHTML = done
            ? '<svg class="bs-icon"><use xlink:href="#i-checkmark"></use></svg>'
            : (name === 'pago' ? '1' : '2');
    };

    const actualizar = () => {
        const metodo = form.querySelector('[name="paymentmethod"]:checked');
        cardForm.hidden = !metodo || metodo.value !== 'tarjeta';
        setStep('pago', !!metodo);
        setStep('terminos', terms.checked);

        const vacio = !form.querySelector('.cart-item-row');
        document.querySelectorAll('[data-checkout-submit]').forEach((btn) => {
            btn.disabled = !metodo || !terms.checked || vacio;
        });
    };

    const recalcular = () => {
        const total = [...form.querySelectorAll('.cart-item-row')].reduce((s, row) => s + parseFloat(row.dataset.price), 0);
        document.querySelectorAll('[data-subtotal]').forEach((el) => { el.textContent = fmt(total); });
        document.querySelectorAll('[data-total]').forEach((el) => { el.textContent = fmt(total); });
    };

    form.addEventListener('change', actualizar);
    form.addEventListener('click', (e) => {
        const quitar = e.target.closest('[data-quitar]');
        if (!quitar) return;
        quitar.closest('.cart-item-row').remove();
        recalcular();
        actualizar();
    });

    // El detalle de la barra mobile es una copia del card "Detalle de pago" (asi los
    // montos se mantienen en un solo lugar); se copia de nuevo cada vez que se abre
    toggle.addEventListener('click', () => {
        const abierto = detalle.hidden;
        if (abierto) {
            const card = form.querySelector('[data-total-info]').cloneNode(true);
            card.classList.remove('card-body', 'max-md:hidden');
            detalle.replaceChildren(card);
        }
        detalle.hidden = !abierto;
        toggle.setAttribute('aria-expanded', abierto);
    });

    recalcular();
    actualizar();
})();
