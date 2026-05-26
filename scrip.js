// BOTON RESERVAR

const reserveButtons = document.querySelectorAll('.reserve-btn');

reserveButtons.forEach(button => {

    button.addEventListener('click', () => {

        alert('Tu reserva en Matchacha ha sido realizada 🍵');

    });

});


// EFECTO SCROLL NAVBAR

window.addEventListener('scroll', () => {

    const navbar = document.querySelector('.navbar');

    if(window.scrollY > 50){

        navbar.style.background = '#FAFAF7';
        navbar.style.padding = '20px';
        navbar.style.borderRadius = '50px';
        navbar.style.boxShadow = '0 5px 20px rgba(0,0,0,0.08)';

    }else{

        navbar.style.background = 'transparent';
        navbar.style.boxShadow = 'none';

    }

});


// SCROLL SUAVE LINKS

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener('click', function(e){

        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        target.scrollIntoView({
            behavior:'smooth'
        });

    });

});


// ANIMACION CARDS

const cards = document.querySelectorAll('.card');

cards.forEach(card => {

    card.addEventListener('mouseenter', () => {

        card.style.transform = 'translateY(-10px) scale(1.02)';

    });

    card.addEventListener('mouseleave', () => {

        card.style.transform = 'translateY(0) scale(1)';

    });

});