
const menuToggle=document.getElementById('menu-toggle');
const navbarLinks=document.querySelectorAll('.navbar a');
// loop links
navbarLinks.forEach(link=>{
    link.addEventListener('click',()=>{
        menuToggle.checked=false;
    });
});

