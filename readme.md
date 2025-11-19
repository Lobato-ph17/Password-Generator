Random Password Generator

Um simples e elegante **Gerador de Senhas Aleatórias**, desenvolvido com **HTML, CSS e JavaScript**.
O projeto cria duas senhas seguras de 15 caracteres ao clicar em um botão, utilizando letras maiúsculas/minúsculas, números e símbolos especiais.

Funcionalidades

* Gera **duas senhas aleatórias** com 15 caracteres cada.
* Suporta:

  * Letras minúsculas (`a–z`)
  * Letras maiúsculas (`A–Z`)
  * Números (`0–9`)
  * Símbolos especiais (`!@#$%...`)
* Interface moderna estilizada com CSS.
* Botão com animação em hover.
* Separador visual para organização da UI.



 Demonstração da Interface

Tela principal exibindo:

* Título do gerador
* Botão "Generate passwords"
* Divider (linha sutil)
* Dois campos exibindo as senhas geradas



Lógica do Gerador

As senhas são criadas selecionando **15 caracteres aleatórios** do array principal:

```js
const chars = [
  "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
  "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
  "0","1","2","3","4","5","6","7","8","9",
  "!","@","#","$","%","^","&","*","(",")",
  "_","-","+","=","{","}","[","]","|",":",";","'","<",">",",",".","?","/","~","`"
];
```

A função que cria as senhas:

```js
generatePassword.addEventListener('click', function(){
    let pass1 = '';
    let pass2 = '';

    for (let i = 0; i < 15; i++) {
        pass1 += chars[Math.floor(Math.random() * chars.length)];
        pass2 += chars[Math.floor(Math.random() * chars.length)];
    }

    password1El.textContent = pass1;
    password2El.textContent = pass2;
});
   ```



Como executar

1. Baixe ou clone o repositório:

   
   git clone https://github.com/Lobato-ph17/password-generator
   

2. Abra o arquivo `index.html` em qualquer navegador moderno.

Não é necessário instalar bibliotecas ou dependências.


Tecnologias usadas

* **HTML5**
* **CSS3**
* **JavaScript Vanilla**



Licença

Este projeto é livre para estudo e uso pessoal.



Autor

**Pedro Henrique Lobato**
Desenvolvedor Full Stack
GitHub: [https://github.com/Lobato-ph17](https://github.com/Lobato-ph17)
