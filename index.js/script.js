
const hamburgerEL =document.querySelector ('.hamburger');
const navigationEL = document.querySelector ('#responsive-navigation');
const bodyEL = document.querySelector ('body');
const backEL = document.querySelector ('.back-container');


document.addEventListener('DOMContentLoaded', function () {

    const hamburger = document.querySelector('.hamburger');
    const responsiveMenu = document.querySelector('#responsive-navigation');

    hamburger.addEventListener('click', function () {

        responsiveMenu.style.transition = 'right 0.3s';
        responsiveMenu.style.right = '0';

   
        let back = document.querySelector('.back-container');
        if (!back) {
            back = document.createElement('div');
            back.className = 'back-container';
            document.body.appendChild(back);
        }


        back.addEventListener('click', function () {


            responsiveMenu.style.right = '-220px';

            setTimeout(() => {
                back.remove();
            }, 300);

        });

    });

});




document.querySelector('.scroll').addEventListener('click' ,function(len){
  len.preventDefault();
  document.querySelector('#red').scrollIntoView( {
    behavior: 'smooth'
  });
});

   // small script to toggle row highlight on click (visual enhancement)
    // document.querySelectorAll('.row').forEach(r=>{
    //   r.addEventListener('click', ()=>{
    //     r.style.background = r.style.background? '': 'linear-gradient(90deg, rgba(255,255,255,0.008), rgba(255,255,255,0.002))';
    //     setTimeout(()=>{ r.style.background = '' }, 600);
    //   })
    // })



