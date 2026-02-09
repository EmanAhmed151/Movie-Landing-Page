
function toggleVideo(){
    let trailer=document.querySelector('.trailer');
    let video=document.querySelector('video');
    video.pause();
    trailer.classList.toggle('active');
    
}
document.addEventListener('keydown', function(e) {
    if (e.key === "Escape") {
        toggleVideo();
    }
});


function changeBackGround(bg, title){
    const banner = document.querySelector('.banner');
    banner.style.background = `url("${bg}") no-repeat center center/cover`;

    const contents = document.querySelectorAll('.content');
    contents.forEach(content => {
        content.classList.remove('active');
        if(content.classList.contains(title)){
            content.classList.add('active');
        }
    });
}


















