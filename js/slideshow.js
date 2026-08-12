function Slideshow(initialImage){
    this.a=DOM.photoA;
    this.b=DOM.photoB;
    this.current=this.a;
    this.next=this.b;
    this.currentIndex=1;

    this.a.classList.add("activePhoto");
    this.b.classList.remove("activePhoto");

    this.show=function(index,animate){
        index=Math.max(1,Math.min(APP_CONFIG.totalPhotos,index));
        var src="photos/"+index+".jpg";

        if(!animate){
            this.a.src=src;
            this.b.src=src;
            this.a.classList.add("activePhoto");
            this.b.classList.remove("activePhoto");
            this.current=this.a;
            this.next=this.b;
            this.currentIndex=index;
            return;
        }

        if(index===this.currentIndex) return;

        var self=this;
        var target=this.next;
        var completed=false;

        function swap(){
            if(completed) return;
            completed=true;
            target.classList.add("activePhoto");
            self.current.classList.remove("activePhoto");
            var old=self.current;
            self.current=target;
            self.next=old;
            self.currentIndex=index;
        }

        target.onload=swap;
        target.onerror=swap;
        target.src=src;

        if(target.complete){
            setTimeout(swap,30);
        }
    };

    this.show(1,false);
}