const menu = document.querySelector('#mobile-menu')
const menuLink = document.querySelector('.navbar__menu')


menu.addEventListener('click', function() {
    menu.classList.toggle('is-active');
    menuLink.classList.toggle('active');
});


const chattyButton = document.querySelector('#chatty-button')
const formalButton = document.querySelector('#formal-button')

const chattyCard = document.querySelector("#chatty-card")
const formalCard = document.querySelector('#formal-card')

if (chattyButton && formalButton && chattyCard && formalCard) {

    chattyButton.addEventListener('click', function() {
        chattyCard.style.display = "block";
        formalCard.style.display = "none";
    });

    formalButton.addEventListener('click', function() {
        formalCard.style.display = "block";
        chattyCard.style.display = "none";
    });
};