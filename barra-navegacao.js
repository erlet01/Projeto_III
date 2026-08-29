// Seleciona todos os itens do menu e o título da página
const navItems = document.querySelectorAll('.nav-item');
const pageTitle = document.getElementById('page-title');

// Adiciona evento de clique em cada aba
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();

        // Remove a classe 'active' de todos os itens
        navItems.forEach(nav => nav.classList.remove('active'));

        // Adiciona a classe 'active' apenas no item clicado
        item.classList.add('active');

        // Atualiza o título da página com base no atributo data-title
        const title = item.getAttribute('data-title');
        pageTitle.textContent = title;
    });
});