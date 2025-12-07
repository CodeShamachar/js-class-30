let container = document.getElementById('containerID');
let colors = ['#e74c3c', '#8e44ad', '#3498db','#56ff53ff',  '#ff9538ff', '#ff29adff']
let Sqr = 500;

for (let i = 0; i < Sqr; i++) {
    let square = document.createElement('div')
    square.classList.add('square')

    square.addEventListener('mouseover', (e) => setColor(e.target) );
    square.addEventListener('mouseout', (e) => removeColor(e.target))

    container.appendChild(square);

}


function setColor (element){
    let color = getRandomColor();
    element.style.background = color;
    element.style.boxShadow = `0 0 2px ${color}, 0 0 10px ${color}`
    
}

function getRandomColor(){
    return colors[Math.floor(Math.random()* colors.length)]

}

function removeColor(element){
    element.style.background = '#1d1d1d'
     element.style.boxShadow = '0 0 2px #000'

}