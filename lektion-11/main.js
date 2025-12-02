function dateOutput() {
  const date = new Date();
  document.body.append(date.toISOString());
  console.log(date);
}
dateOutput();

//IIFE
(function () {
  const date = new Date();
  document.body.append(date.toISOString());
})();

//IIFE pilsyntax
(async () => {
  const date = new Date();
  document.body.append(date.toISOString());
})();
