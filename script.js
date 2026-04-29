const botao = document.querySelector('.header-menu');
const sidebar = document.querySelector('.sidebar');

if (botao && sidebar) {
    botao.addEventListener('click', () => {
        sidebar.classList.toggle('ativo');
        botao.classList.toggle('ativo');
    });
}


const header = document.querySelector('.header');

if (header) {
    window.addEventListener('scroll', () => {
        if (window.innerWidth > 1024) {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }
    });
}

/* ======== MODAL DE CONTATO ======== */
const botoesContato = document.querySelectorAll('.btn-contato');
const modalContato = document.getElementById('modal-contato');
const fecharModal = document.querySelector('.fechar-modal');

if (modalContato && fecharModal) {
    botoesContato.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modalContato.classList.add('ativo');
        });
    });

    fecharModal.addEventListener('click', () => {
        modalContato.classList.remove('ativo');
    });

    // Fechar ao clicar fora do modal
    window.addEventListener('click', (e) => {
        if (e.target === modalContato) {
            modalContato.classList.remove('ativo');
        }
    });

    // Envio do formulário de contato
    const formContato = document.getElementById('form-contato');
    if (formContato) {
        formContato.addEventListener('submit', (e) => {
            e.preventDefault(); // Evita que a página recarregue
            alert('Mensagem enviada com sucesso! Em breve entraremos em contato.');
            formContato.reset(); // Limpa os campos do formulário
            modalContato.classList.remove('ativo'); // Fecha o modal
        });
    }
}

/* ======== MODAL DE RESUMO DE DESTINO ======== */
const botoesResumo = document.querySelectorAll('.btn-resumo');
const modalResumo = document.getElementById('modal-resumo');
const fecharModalResumo = document.querySelector('.fechar-modal-resumo');
const btnFecharResumo = document.querySelector('.btn-fechar-resumo');
const resumoTitulo = document.getElementById('resumo-titulo');
const resumoTexto = document.getElementById('resumo-texto');

if (modalResumo && fecharModalResumo) {
    botoesResumo.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Pega os dados do link clicado
            const cidade = btn.getAttribute('data-cidade');
            const resumo = btn.getAttribute('data-resumo');
            
            // Preenche o modal
            resumoTitulo.textContent = cidade;
            resumoTexto.textContent = resumo;
            
            // Abre o modal
            modalResumo.classList.add('ativo');
        });
    });

    const closeResumo = () => modalResumo.classList.remove('ativo');
    
    fecharModalResumo.addEventListener('click', closeResumo);
    if(btnFecharResumo) btnFecharResumo.addEventListener('click', closeResumo);

    // Fechar ao clicar fora do modal
    window.addEventListener('click', (e) => {
        if (e.target === modalResumo) {
            closeResumo();
        }
    });
}