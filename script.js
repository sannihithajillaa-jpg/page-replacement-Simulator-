function calculate(){
    let pages = document.getElementById("pages").value
    .split(" ")
    .map(Number);
    let capacity = parseInt(
    document.getElementById("frames").value);
    let algo =
    document.getElementById("algo").value;
    let frames = [];
    let faults = 0;
    let hits = 0;
    let output = "";
    let states = [];
// ================= FIFO =================
if(algo == "fifo"){
    let index = 0;
    for(let i=0; i<pages.length; i++){
        let page = pages[i];
        if(!frames.includes(page)){
            if(frames.length < capacity){
                frames.push(page);
            }
            else{
                frames[index] = page;
                index = (index + 1) % capacity;
            }
            faults++;
        }
        else{
            hits++;
        }
        states.push([...frames]);
    }
    output += "FIFO PAGE REPLACEMENT\n\n";
}
// ================= LRU =================
else if(algo == "lru"){
    let recent = [];
    for(let i=0; i<pages.length; i++){
        let page = pages[i];
        if(!frames.includes(page)){
            if(frames.length < capacity){
                frames.push(page);
            }
            else{
                let lru = recent[0];
                let pos = frames.indexOf(lru);
                frames[pos] = page;
                recent.shift();
            }
            faults++;
        }
        else{
            hits++;
            recent.splice(recent.indexOf(page),1);
        }
        recent.push(page);
        states.push([...frames]);
    }
    output += "LRU PAGE REPLACEMENT\n\n";
}
// ================= OPTIMAL =================
else if(algo == "optimal"){
    for(let i=0; i<pages.length; i++){
        let page = pages[i];
        if(!frames.includes(page)){
            if(frames.length < capacity){
                frames.push(page);
            }
            else{
                let farthest = -1;
                let replaceIndex = -1;
                for(let j=0; j<frames.length; j++){
                    let nextUse =
                    pages.slice(i+1)
                    .indexOf(frames[j]);
                    if(nextUse == -1){
                        replaceIndex = j;
                        break;
                    }
                    if(nextUse > farthest){
                        farthest = nextUse;
                        replaceIndex = j;
                    }
                }
                frames[replaceIndex] = page;
            }
            faults++;
        }
        else{
            hits++;
        }
        states.push([...frames]);
    }
    output += "OPTIMAL PAGE REPLACEMENT\n\n";
}
// ================= OUTPUT =================
output += "Total Page Faults = "+ faults + "\n";
output += "Total Page Hits = "+ hits;
document.getElementById("output").innerText= output;
// ================= DISPLAY =================
drawFrames(states, capacity);
}
// ================= DRAW FUNCTION =================
function drawFrames(states, capacity){
    let div =document.getElementById("framesBox");
    div.innerHTML = "";
    states.forEach((state,index)=>{
        let row = document.createElement("div");
        row.className = "row";
        let label =document.createElement("div");
        label.innerHTML = "Step " + (index+1);
        label.style.marginRight = "10px";
        row.appendChild(label);
        for(let i=0; i<capacity; i++){
            let box =document.createElement("div");
            box.className = "box";
            box.innerHTML =state[i] !== undefined
            ? state[i]: "-";
            row.appendChild(box);
        }
        div.appendChild(row);
    });
}