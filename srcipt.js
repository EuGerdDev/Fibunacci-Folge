let one = 1;
let two = 1;
let count = 0;
function compute(){
    let onelocal = one;
    let twolocal = two;
    let threelocal = onelocal + twolocal;
    one = twolocal;
    two = threelocal;
    
    count += 1;
    document.getElementById("count").textContent = count;
    let fibunacci = document.getElementById("fibunacci");
    fibunacci.innerHTML += `<span class="number" >${threelocal.toLocaleString('de-DE', {minimumFractionDigits: 0, maximumFractionDigits: 2})}</span>`;
    

}
function computing(){
    setInterval(function(){
        if(count < 1000){
            compute();
        }
    }, 1)
}
computing();
