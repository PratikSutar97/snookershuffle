/* ==========================================
   SOUND MANAGER
========================================== */

const Sounds = {

    shuffle: new Audio("assets/sounds/shuffle.mp3"),

    tick: new Audio("assets/sounds/tick.mp3"),

    reveal: new Audio("assets/sounds/reveal.mp3"),

    reset: new Audio("assets/sounds/reset.mp3"),

    error: new Audio("assets/sounds/error.mp3")

};

Object.values(Sounds).forEach(sound=>{

    sound.preload="auto";

});

function playSound(name){

    if(!Sounds[name]) return;

    Sounds[name].pause();

    Sounds[name].currentTime=0;

    Sounds[name].play();

}