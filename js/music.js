window.setupMusic=function(){
    var d=DOM;
    var music=d.bgMusic;
    if(!music) return;

    music.volume=0.35;

    d.musicButton.onclick=function(){
        if(music.paused){
            music.play().then(function(){
                d.musicButton.textContent="🔊";
            }).catch(function(){});
        }else{
            music.pause();
            d.musicButton.textContent="🎵";
        }
    };

    document.addEventListener("pointerdown",function(){
        if(music.paused){
            music.play().then(function(){
                d.musicButton.textContent="🔊";
            }).catch(function(){});
        }
    },{once:true});
};