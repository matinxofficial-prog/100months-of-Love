window.runFastPhotoTimeline=function(slide){
    var i=1;
    var stopped=false;
    var timer=null;

    function next(){
        if(stopped || i>APP_CONFIG.totalPhotos) return;

        slide.show(i,true);

        // Slow -> fast pacing across the 150 photos.
        // The early memories breathe, then the pace builds toward the climax.
        var progress=(i-1)/(APP_CONFIG.totalPhotos-1);
        var eased=Math.pow(progress,1.55);
        var delay=Math.round(
            APP_CONFIG.photoStartMs+
            (APP_CONFIG.photoEndMs-APP_CONFIG.photoStartMs)*eased
        );

        i++;
        timer=setTimeout(next,delay);
    }

    next();

    return {
        stop:function(){
            stopped=true;
            if(timer){
                clearTimeout(timer);
                timer=null;
            }
        }
    };
};