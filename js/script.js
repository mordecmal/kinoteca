const colores = ["rojo", "verde", "azul"];
for (let i = 0; i < colores.length; i++) {
console.log(colores[i]);
}
for (const color of colores) {
console.log(color);
}
colores.forEach((color) => console.log(color));
//prueba