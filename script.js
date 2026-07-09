// Função para curtir e descurtir o post
function toggleLike(button) {
    // Seleciona o elemento que mostra o número de curtidas dentro do botão clicado
    const likeCountElement = button.querySelector('.like-count');
    let currentLikes = parseInt(likeCountElement.innerText);

    // Verifica se o botão já foi curtido (checando se tem a classe 'liked')
    if (button.classList.contains('liked')) {
        // Se já estava curtido, diminui 1 e remove a classe
        currentLikes--;
        button.classList.remove('liked');
    } else {
        // Se não estava curtido, aumenta 1 e adiciona a classe
        currentLikes++;
        button.classList.add('liked');
    }

    // Atualiza o texto na tela
    likeCountElement.innerText = currentLikes;
}