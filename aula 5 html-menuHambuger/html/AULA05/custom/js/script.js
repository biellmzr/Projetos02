
//menu hamburger


document.querySelector('.btn-menu').addEventListener('click',function(){

    document.querySelector('#navegacao').classList.toggle('open');
    

})


// menu fixo scroll
//adicionando um evento ouvinte para o scroll da tela 

window.addEventListener('scroll', function(){


    //vereficando a posiçao do scroll no eixo y
    if(window.scrollY >= 10)
    {
        //adiciona a classe "fixed-scroll" ao elemento com id "topo"
        document.querySelector('#topo').classList.add('fixed-scroll');

    }

    else
    {
        //remove a classe "fixed-scroll" ao elemento com id "topo"
        
        document.querySelector('#topo').classList.remove('fixed-scroll');

    }
})


  











