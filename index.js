const input=document.getElementById("input");
const button=document.getElementById("button");
const colors = ['red', 'blue', 'green', 'orange'];
let colorIndex = 0;

setInterval(() => {
    button.style.borderColor = colors[colorIndex];
    colorIndex = (colorIndex + 1) % colors.length;
}, 100);

function reverseString(str){
    return str.split("").reverse().join("")
}

function check(){
    const value = input.value
    const reverse = reverseString(value)

    if(value === reverse){
        alert("P A L I N D R O M E😲")

    } else {
        alert("N O T  P A L I N D R O M E😒")
    }
    input.value = "";
}