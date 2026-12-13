const table = document.getElementById("table");

const layout = [

    "X................X",
    "XX..........XXXXXX",
    "XX..........XXXXXX",
    "XXXXXXXXXXXXXXXXXX",
    "XXXXXXXXXXXXXXXXXX",
    "XXXXXXXXXXXXXXXXXX",
    "XXXXXXXXXXXXXXXXXX",
    "..................",
    "..XXXXXXXXXXXXXXXX",
    "..XXXXXXXXXXXXXXXX"

];


layout.forEach((rowText, rowIndex) => {
    rowText.split("").forEach((char, colIndex) => {
        if (char === "X") {
        const cell = document.createElement("div");
        cell.className="cell";
        cell.style.gridRow=rowIndex+1;
        cell.style.gridColumn=colIndex+1;
        table.appendChild(cell);
        }
    });
});