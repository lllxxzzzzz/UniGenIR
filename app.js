document.querySelector("#round").addEventListener("change", event => {
  const index = Number(event.target.value);
  document.querySelector("#caption").textContent = (index === 10 ? "Average over ten rounds" : "Round " + (index + 1)) + ", in percent · Paper Table 1";
  for (const row of document.querySelectorAll("#caption ~ tbody tr")) {
    const method = row.querySelector("th").textContent;
    row.querySelectorAll("td").forEach((cell, i) => {
      cell.textContent = Object.values(metrics)[i][method][index].toFixed(2);
    });
  }
});
