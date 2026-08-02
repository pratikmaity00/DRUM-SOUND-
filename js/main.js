const sounds = {
  bass: new Howl({ src: ['./sound/bass.mp3'] }),
  snare: new Howl({ src: ["./sound/snare.mp3"] }),
  hit: new Howl({ src: ["./sound/hi-hat.mp3"] }),
  tom: new Howl({ src: ["./sound/tom-tom.mp3"] }),
  cymbal: new Howl({ src: ["./sound/cymbal.mp3"] }),
};

const drums = document.querySelectorAll('.card');

drums.forEach(drum => {
    drum.addEventListener('click',() => {
        const soundname = drum.dataset.sound;
        sounds[soundname].play();
    })
})
