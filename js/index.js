$('a').click(function() {
    $('html, body').animate({
        scrollTop: $( $.attr(this, 'href') ).offset().top
    }, 1000);

    return false;
});

$(window).scroll(function(){
    const bannerMenu = $('#banner-menu'),
    home = $('#abrir-home'),
    scroll = $(window).scrollTop();
  
    if (scroll >= 100){
        bannerMenu.addClass('fixed');
        home.show();
    }else{
        bannerMenu.removeClass('fixed');
        home.hide();
    } 
});

$("#menu-mobile").click(function() {
    $("#abrir-menu-mobile").slideToggle();
});

const options = {
    strings: [
        'Desenvolvimento de <b class="titulo-port-main">Softwares Personalizados</b>',
        'Sistemas para <b class="titulo-port-main">Funerárias</b>',
        'Soluções para <b class="titulo-port-main">Cemitérios</b>',
        'Consultoria em <b class="titulo-port-main">Tecnologia da Informação</b>',
        'Suporte Técnico <b class="titulo-port-main">Especializado</b>',
        'Hospedagem e <b class="titulo-port-main">Integração de Sistemas</b>',
        'Tecnologia sob medida com <b class="titulo-port-main">Alta Qualidade</b>'
    ],
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 2000,
    loop: true
};

const typed = new Typed('#digitar', options);