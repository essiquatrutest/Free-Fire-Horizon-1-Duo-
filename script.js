// A URL de destino para onde o usuário será levado ao clicar no botão
// *SUBSTITUA ESTA URL PELO SEU LINK REAL (Google Forms ou WhatsApp)!*
const URL_INSCRICAO = 'https://docs.google.com/forms/d/e/1FAIpQLSc_EfDCet8LdAIeVDfUxzak8hydJGWlFb9x3CsGAUXT37zjPA/viewform?usp=publish-editor'; 

// 1. Encontrar o botão de inscrição no HTML pelo seu ID
const btnInscricao = document.getElementById('btn-inscricao');

// 2. Definir a função que será executada ao clicar
function redirecionarParaInscricao() {
    // Abre a URL em uma nova aba para que o usuário não perca o site
    window.open(URL_INSCRICAO, '_blank');
}

// 3. Adicionar o "ouvinte" de clique ao botão
if (btnInscricao) {
    btnInscricao.addEventListener('click', redirecionarParaInscricao);
} else {
    // Mensagem de erro (útil para debug no celular)
    console.error("Erro: O botão de inscrição com ID 'btn-inscricao' não foi encontrado.");
}
