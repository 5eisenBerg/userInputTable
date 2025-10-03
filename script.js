document.getElementById("generateBtn").addEventListener("click", generateTable);

function generateTable() {
  const num = document.getElementById("number").value.trim();
  const outputDiv = document.getElementById("tableOutput");

  if (num === "" || isNaN(num)) {
    outputDiv.innerHTML =
      "<p style='color:red;'>⚠️ Please enter a valid number!</p>";
    return;
  }

  let n = parseInt(num);
  let result = "<h3>Table of " + n + "</h3>";

  // Generate multiplication table up to 10
  for (let i = 1; i <= 10; i++) {
    result += `<div class="table-row">${n} × ${i} = ${n * i}</div>`;
  }

  outputDiv.innerHTML = result;
}
