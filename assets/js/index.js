
var alllinks=document.querySelectorAll("nav a")
var allsections=document.querySelectorAll("section")

window.addEventListener("scroll",scrollspy)

function scrollspy(){
    var currentid="";
     for( let i=0 ; i< allsections.length ; i++ ){
       console.log("scrollY",scrollY)
        if(scrollY >=allsections[i].offsetTop){
            console.log("top",allsections[i].offsetTop)
            currentid= allsections[i].getAttribute("id")
        }
        for(let x=0; x< alllinks.length; x++ ){
            if(alllinks[x].getAttribute("href")== `#${currentid}`){
                alllinks[x].classList.add("active")
            }else{
                   alllinks[x].classList.remove("active")
            }
        }
    }
}
scrollspy()

var mode=document.getElementById("theme-toggle-button")
 if(localStorage.getItem("mode")){
    if(localStorage.getItem("mode")=="dark"){
        document.documentElement.classList.add("dark") 
    }
     else   
         document.documentElement.classList.remove("dark")  
    }
    else {
      localStorage.setItem("mode","dark")
    }





///* modebutton*///
mode.addEventListener("click",()=> {
    document.documentElement.classList.toggle("dark")
    if(localStorage.getItem("mode")=="dark"){
        localStorage.setItem("mode","dark")
    } else{
        localStorage.setItem("mode","light")
    }
})
// *sidebar*//
document.getElementById("settings-toggle").addEventListener("click",function(){
    document.getElementById("settings-sidebar").classList.toggle("translate-x-full")
    this.classList.toggle("show")
})

// *fonts*///
var fonts=document.querySelectorAll(".fonts button")
if(localStorage.getItem("font")){
    var currentfont=localStorage.getItem("font") ;
    if(currentfont=="font-alexandria"){
        document.body.classList.remove("font-cairo")
             document.body.classList.remove("font-tajawal")
                  document.body.classList.add("font-alexandria")
    }
    if(currentfont=="font-tajwal"){
         document.body.classList.remove("font-cairo")
             document.body.classList.add("font-tajawal")
                  document.body.classList.remove("font-alexandria")
    }
     if(currentfont=="font-cairo"){
     document.body.classList.add("font-cairo")
             document.body.classList.remove("font-tajawal")
                  document.body.classList.remove("font-alexandria")
     }



fonts.forEach((btn)=>{
    if(btn.getAttribute("data-font")==currentfont){
        btn.classList.add("active")
    }else{
         btn.classList.remove("active") 
    }
})
}
for (let i=0;i<fonts.length;i++) {
    fonts[i].addEventListener("click",()=>{
        document.body.classList.remove("font-alexandria")
          document.body.classList.remove("font-cairo")
            document.body.classList.remove("font-tajawal")
   
    for(let x=0;x<fonts.length;x++){
fonts[x].classList.remove("active") 
    }


    fonts[i].classList.add("active")
    document.body.classList.add(`font-${fonts[i].getAttribute("data-font")}`);

localStorage.setItem("font",fonts[i].getAttribute("data-font"))
    })
}

//slider//
var crdwidth=document.querySelector(".testimonial-card").offsetWidth;
var index=0;
document.getElementById("next-testimonial").addEventListener("click",function(){
    index++;
    if(index==4){
        index=0;
    }
    update();
});
document.getElementById("prev-testimonial").addEventListener("click",function(){
    index--;
    if(index<0){
        index=3;
    }
    update();
});
function update(){
    document.getElementById("testimonials-carousel").style.transform= `translatex(${crdwidth*index}px)`;
}
// *nav&tabs*///////
var alltabs=document.querySelectorAll("#portfolio-filters button");
var allcards=document.querySelectorAll(".portfolio-item");
for(let i=0;i<alltabs.length;i++){
    alltabs[i].addEventListener("click",()=>{
        var filter=alltabs[i].getAttribute("data-filter")
        for(let h=0;h<alltabs.length;h++){
            alltabs[h].classList.remove("active","bg-linear-to-r","from-primary","to-secondary","text-white")
        }
         alltabs[i].classList.add("active","bg-linear-to-r","from-primary","to-secondary","text-white")
              for(let i=0;i<allcards.length;i++){
                allcards[i].style.transition="opacity 0.3s,transform 0.3s"
                allcards[i].style.transform="scale(.4)"
                  allcards[i].style.opacity="0"
                  setTimeout(()=>{
                        allcards[i].style.display="none"
              },400)
              var categ=allcards[i] .getAttribute("data-category")
              if(filter==categ||filter=="all"){
                setTimeout(()=>{
                        allcards[i].style.display="block"
                        setTimeout(()=>{
allcards[i].style.transition="opacity 0.3s,transform 0.3s"
                allcards[i].style.transform="scale(1)"
                  allcards[i].style.opacity="1"
                  
                },100)
            },400)  
              }
              }
    })

}

//*colors*//////////////
const colorbuttons=document.querySelectorAll("#theme-colors-grid button ")

colorbuttons.forEach(function(btn){
let primary=btn.dataset.primary
let secondary=btn.dataset.secondary
let accent=btn.dataset.accent
console.log(primary,secondary,accent)
localStorage.setItem ("primary",primary)
localStorage.setItem ("secondary",secondary)
localStorage.setItem ("accent",accent)
document.documentElement.style.setProperty("--color-primary",primary)
document.documentElement.style.setProperty("--color-secondary",secondary)
document.documentElement.style.setProperty("--color-accent",accent) 
colorbuttons.forEach(function(b){
b.classList.remove("active-color")
})
btn.classList.add("active-color")
})

const prmsaved=localStorage.getItem ("primary")
const secsaved=localStorage.getItem ("secondary") 
const accsaved=localStorage.getItem (" accent") 
if(prmsaved&&secsaved&&accsaved){
ocument.documentElement.style.setProperty("--color-primary",primary)
document.documentElement.style.setProperty("--color-secondary",secondary)
document.documentElement.style.setProperty("--color-accent",accent) 
colorbuttons.forEach(function(b){
if(b.data.primary==prmsaved&&b.dataset.secondary==secsaved&&b.dataset.accent==accsaved){
    b.classList.add("active-color")
}else{
    b.classList.remove("active-color")
}
})


}