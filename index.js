const chars = [
  "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z",
  "A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
  "0","1","2","3","4","5","6","7","8","9",
  "!","@","#","$","%","^","&","*","(",")",
  "_","-","+","=","{","}","[","]","|",":",";","'","<",">",",",".","?","/","~","`"
];

const generatePassword = document.querySelector('.password-btn')
const password1El = document.querySelector('.password1');
const password2El = document.querySelector('.password2');

// objetivo: 

// - gerar de forma aleatoria 15 dos caracteres da const chars 
// - colocar esses caracteres dentro do p da div password 




generatePassword.addEventListener('click', function(){
    
    let pass1 = '';
    let pass2 = ''; 

    for (let i =0; i<15; i++) {
        pass1 += chars[Math.floor(Math.random() * chars.length)]; 
        pass2 += chars[Math.floor(Math.random() * chars.length)]; 
    }
    password1El.textContent = pass1;
    password2El.textContent = pass2;
})
