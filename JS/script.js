const fecha = new Date();

document.getElementById("fecha").innerHTML =
"© " +
fecha.getFullYear() +
" | Traigamos el Color de Vuelta";

document.getElementById("btnColor").addEventListener("click",()=>{

    alert(
        "Cada color comunica emociones, ideas y sentimientos diferentes."
    );

});

window.addEventListener("scroll",()=>{

    const scroll = window.scrollY;

    document.querySelector(".hero").style.backgroundPositionY =
    scroll * 0.5 + "px";

});