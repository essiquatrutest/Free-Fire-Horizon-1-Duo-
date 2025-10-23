// URL do formulário de inscrição
const URL_INSCRICAO = 'https://docs.google.com/forms/d/e/1FAIpQLSc_EfDCet8LdAIeVDfUxzak8hydJGWlFb9x3CsGAUXT37zjPA/viewform?usp=publish-editor';

// Função para redirecionar para inscrição
function redirecionarParaInscricao() {
    window.open(URL_INSCRICAO, '_blank');
}

// Adicionar event listeners para todos os botões de inscrição
document.addEventListener('DOMContentLoaded', function() {
    // Botões de inscrição
    const botoesInscricao = [
        document.getElementById('btn-inscricao-nav'),
        document.getElementById('btn-inscricao-hero'),
        document.getElementById('btn-inscricao-final')
    ];

    botoesInscricao.forEach(botao => {
        if (botao) {
            botao.addEventListener('click', redirecionarParaInscricao);
        }
    });

    // Smooth scroll para links de navegação
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar transparência ao rolar
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 100) {
            navbar.style.background = 'rgba(10, 14, 39, 0.95)';
            navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.2)';
        } else {
            navbar.style.background = 'rgba(10, 14, 39, 0.8)';
            navbar.style.boxShadow = 'none';
        }

        lastScroll = currentScroll;
    });

    // Animação de entrada para elementos ao rolar
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar cards e seções
    const animatedElements = document.querySelectorAll('.detail-card, .prize-card, .rule-item, .showcase-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(el);
    });
});
