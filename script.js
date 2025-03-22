const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 200) {
        scrollToTopBtn.style.display = 'block';
    } else {
        scrollToTopBtn.style.display = 'none';
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
const cartButtons = document.querySelectorAll('.add-to-cart');
const cartNotification = document.getElementById('cartNotification');

cartButtons.forEach(button => {
    button.addEventListener('click', () => {
        cartNotification.style.display = 'block';
        setTimeout(() => {
            cartNotification.style.display = 'none';
        }, 2000);
    });
});
var menuitems = document.getElementById("menuitems");
menuitems.style.maxHeight = "0px";
function menutoggle(){
    if(menuitems.style.maxHeight == "0px"){
        menuitems.style.maxHeight = "200px";
    }
    else {
        menuitems.style.maxHeight = "0px";
    }
}
const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});

/*--------------------------js for galery */
