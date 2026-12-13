const table = document.getElementById("table");

const layout = [

    "H . . . . . . . . . . . . . . . . He",
    "Li Be . . . . . . . . . . B C N O F Ne",
    "Na Mg . . . . . . . . . . Al Si P S Cl Ar",
    "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr",
    "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe",
    "Cs Ba 57-71 Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn",
    "Fr Ra 89-103 Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og",
    ". . . . . . . . . . . . . . . . . .",
    ". . La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu",
    ". . Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr"

];


layout.forEach((rowText, rowIndex) => {
    rowText.split(" ").forEach((symbol, colIndex) => {
        if (symbol !== ".") {
        const cell = document.createElement("div");
        cell.className="cell";

        const info=elements[symbol];

        if (info){
            cell.classList.add(info.cat);
            cell.innerHTML= `<span class="num">${info.n}</span><span class="symbol">${symbol}</span><span class="mass">${info.mass}</span> <span class="name">${info.name}</span>`;
        }
        else{
            cell.textContent=symbol;
            cell.classList.add(symbol==="57-71"? "lanthanide": "actinide");
        }
        
        cell.style.gridRow=rowIndex+1;
        cell.style.gridColumn=colIndex+1;
        table.appendChild(cell);
        }
    });
});