(function(){
var slide=new Slideshow(DOM.photo);
var photoTimeline=null;
var finished=false;

try{startBackgroundEffects();}catch(e){console.warn("Background effects skipped:",e);}
try{setupCanvases();}catch(e){console.warn("Canvas effects skipped:",e);}
try{setupMusic();}catch(e){console.warn("Music setup skipped:",e);}

function finish(){
    if(finished)return;
    finished=true;

    // Stop the rapid slideshow before any ending transition.
    if(photoTimeline){
        photoTimeline.stop();
        photoTimeline=null;
    }

    DOM.counter.textContent=APP_CONFIG.totalMonths;

    // Lock the final favorite photo.
    slide.show(APP_CONFIG.favoritePhoto,false);

    DOM.celebration.style.display="block";
    DOM.favoriteSection.classList.add("favoriteShow");

    document.body.style.background=
        "radial-gradient(circle at center,#fff6c7,#d99a22 48%,#3d2a05)";

    finalMagic();

    // Show final anniversary message.
    setTimeout(function(){
        DOM.endingOverlay.classList.add("show");
    },2600);

    // Hide it before showing the letter.
    setTimeout(function(){
        DOM.endingOverlay.classList.remove("show");

        setTimeout(function(){
            showLetter();
        },800);
    },7500);
}

function start(){
    DOM.loadingScreen.classList.add("fadeOutScreen");

    setTimeout(function(){
        DOM.loadingScreen.style.display="none";
        DOM.mainContent.classList.add("mainShow");

        DOM.journeyTitle.animate(
            [
                {transform:"translateY(20px)",opacity:0},
                {transform:"translateY(0)",opacity:1}
            ],
            {duration:1000,fill:"forwards"}
        );

        photoTimeline=runFastPhotoTimeline(slide);
        runMonthCounter(finish);
    },900);
}

window.addEventListener("load",function(){
    setTimeout(start,APP_CONFIG.loadingMs);
});

DOM.replayButton.addEventListener("click",function(){
    location.reload();
});
})();