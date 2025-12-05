const imagens = [
  "https://i.pinimg.com/1200x/a8/ba/1e/a8ba1e6e18c4640037999c970cb4415f.jpg",
  "https://sinasefe.org.br/site/wp-content/uploads/sites/3/2023/10/outubroRosa2023.jpg",
  "https://www.locomotiva.com.br/wp-content/uploads/2022/09/01-Arte-Banner-outubro-rosa-02.png"
];

let indice = 0;
const imgElement = document.getElementById("carrossel-img");

setInterval(() => {
  indice = (indice + 1) % imagens.length;
  imgElement.src = imagens[indice];
}, 3000);
