document.querySelectorAll('form[data-formspree]').forEach((form) => {
    const button = form.querySelector('[type="submit"]');
    const status = form.querySelector('[data-form-status]');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const data = new FormData(form);
        button.disabled = true;
        status.textContent = 'Enviando tu consulta…';

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: data,
                headers: { Accept: 'application/json' },
            });

            if (!response.ok) {
                throw new Error('Formspree no confirmó el envío');
            }

            form.reset();
            status.textContent = '¡Gracias por escribirme! Recibí tu consulta.';
        } catch {
            status.textContent =
                'No pude enviar tu consulta. Probá de nuevo o escribime a hola@muycelina.com.';
        } finally {
            button.disabled = false;
        }
    });
});
