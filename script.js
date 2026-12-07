
const SQUARE_COUNT=3;
const TIMER_SPEED=10;
const SPEED=2;

const box = document.querySelector("#box");

const firstSquare= document.querySelector("#square");

firstSquare.style.left="225px"; //width/2 - boxwidth/2
firstSquare.style.top= "175px";

firstSquare.addEventListener("click", ()=>{
    alert("OMG YOU CLCIKED ME");
});

// Change background color when mouseover #square
firstSquare.addEventListener("mouseover", ()=>{
    firstSquare.style.backgroundColor="yellow";
});

firstSquare.addEventListener("mouseout", ()=>{
    firstSquare.style.backgroundColor="red";
});

// Function to create random color
function getColor(){
    return "#" + Math.floor(Math.random()*16777215).toString(16);
}

// All other Squares
for(let i=0; i<SQUARE_COUNT; i++){
    let square= document.createElement("img");
    square.src="laughing_man.jpg";
    square.alt="Catch the laughing man";
    square.className="square";
    square.style.left="225px";
    square.style.top="175px";

    // Change image when mouseover
    square.addEventListener("mouseover", ()=>{
        square.src="orochimaru_50x50.jpg";
    });

    // Change image back when mouseout
    square.addEventListener("mouseout", ()=>{
        square.src="laughing_man.jpg";
    });

    box.appendChild(square);
}

Array.from(box.children).forEach(
    (element) =>{
        let dx = SPEED * (Math.random()*2-1);
        let dy = SPEED * (Math.random()*2-1);
        let x = parseInt(element.style.left);
        let y = parseInt(element.style.top);

        setInterval(()=>{
            if(x<=0 || x >=450){
                dx*=-1;

                // Change border and background color
                let color = getColor();
                element.style.borderColor=color;
                element.style.backgroundColor=color;
            }

            if(y<=0 || y >=350){
                dy*=-1;

                // Change border and background color
                let color = getColor();
                element.style.borderColor=color;
                element.style.backgroundColor=color;
            }

            x = x + dx;
            y = y + dy;

            element.style.left = x + "px";
            element.style.top = y + "px";

        },TIMER_SPEED);
    }
);
