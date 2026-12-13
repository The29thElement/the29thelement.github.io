const heroTitle = document.querySelector("#home h1")
const phrases = [
    "hi, im cooper noyes", 
    "hola, soy cooper noyes", 
    "bonjour, je suis cooper noyes", 
    "やあ、クーパーノイズだよ"]
let phraseIdx = 0;
let letterIdx = 0;
let isDeleting = false;

function typeLoop() {
    if (heroTitle) {
        const currentPhrase = phrases[phraseIdx]
        let delay = 100;

        if(!isDeleting) {
            heroTitle.textContent = currentPhrase.substring(0, letterIdx + 1);
            letterIdx++;
            delay = 50 + 100 * Math.random();

            if(letterIdx === currentPhrase.length) {
                isDeleting = !isDeleting;
                delay = 1500;
            }

        }
        else if(isDeleting) {
            heroTitle.textContent = currentPhrase.substring(0, letterIdx - 1);
            letterIdx--;
            delay = 50;

            if(letterIdx === 0) {
                isDeleting = !isDeleting;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                delay = 500;
            }
        }
        setTimeout(typeLoop, delay)
    }
}
typeLoop();

const yearSpan = document.querySelector("#year")
if(yearSpan) {
    const year = new Date().getFullYear();
    yearSpan.textContent = year;
}