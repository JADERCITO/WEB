const API_URL = "https://script.google.com/macros/s/AKfycbzL-f80scw4ho6blNAK3d8JLkApJBx1qTkJ6iDeEZQt8SHCAZb4jH21dPFPNtNffzZsHA/exec";

async function analizar() {
  document.getElementById("resultado").innerText = "Analizando mercado...";

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      body: JSON.stringify({
        pair: "EURUSD",
        timeframe: "5M"
      })
    });

    const data = await response.json();
    document.getElementById("resultado").innerText = data.result;
  } catch (e) {
    document.getElementById("resultado").innerText =
      "Error al conectar con la IA";
  }
}
