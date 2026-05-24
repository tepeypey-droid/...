const question = document.querySelector(".question")
const gif = document.querySelector(".gif")
const yesbtn = document.querySelector(".yes-btn")
const nobtn = document.querySelector(".no-btn")

yesbtn.addEventListener("click", ()=> {
    question.innerHTML = "Yayyy I love you";
    gif.src="https://i.pinimg.com/originals/54/af/a0/54afa0c1cf345d3b30c21802e73cf2aa.gif"
    
})
nobtn.addEventListener("mouseover", ()=> {
    const nobtnRect = nobtn.getBoundingClientRect();
    const maxX = window.innerWidth - nobtnRect.width;
    const maxY = window.innerHeight - nobtnRect.height;

    const randomX = Math.floor(Math.random() * maxX)
    const randomY = Math.floor(Math.random() * maxY)

    nobtn.style.left = randomX + "px";
    nobtn.style.top = randomY + "px"
})