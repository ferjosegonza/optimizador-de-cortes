function optimizar() {
  const anchoTela = parseFloat(document.getElementById("anchoTela").value);
  const panosInput = document.getElementById("panos").value.trim().split("\n");

  // Parsear paños
  let panos = [];
  panosInput.forEach(linea => {
    const [dim, cant] = linea.split(",");
    const [alto, ancho] = dim.split("x").map(Number);
    panos.push({ alto, ancho, cantidad: parseInt(cant) });
  });

  // Algoritmo simple: llenar filas hasta completar ancho
  let filas = [];
  panos.forEach(p => {
    for (let i = 0; i < p.cantidad; i++) {
      let colocado = false;
      for (let fila of filas) {
        let anchoUsado = fila.reduce((s, pa) => s + pa.ancho, 0);
        if (anchoUsado + p.ancho <= anchoTela) {
          fila.push(p);
          colocado = true;
          break;
        }
      }
      if (!colocado) filas.push([p]);
    }
  });

  // Calcular largo total
  let largoTotal = filas.reduce((s, fila) => s + Math.max(...fila.map(p => p.alto)), 0);

  document.getElementById("resultado").innerText =
    `Necesitas aproximadamente ${largoTotal/100} metros de tela.`;

  // Dibujar en canvas
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  let y = 10;
  filas.forEach(fila => {
    let x = 10;
    let altoFila = Math.max(...fila.map(p => p.alto));
    fila.forEach(p => {
      ctx.strokeRect(x, y, p.ancho, p.alto);
      ctx.fillText(`${p.ancho}x${p.alto}`, x+5, y+15);
      x += p.ancho;
    });
    y += altoFila + 10;
  });
}
