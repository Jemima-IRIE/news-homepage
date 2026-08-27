const boutonBurger = document.getElementsByClassName('bouton-menu-burger');
console.log(boutonBurger)
const listeNavigation = document.getElementsByClassName('responsive');
boutonBurger[0].addEventListener('click', () =>{
    listeNavigation[0].classList.toggle("active");
})
boutonBurger[1].addEventListener('click', ()=>{
    listeNavigation[0].classList.toggle("active");
}
)