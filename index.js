const imgArray = [
  "https://fastly.picsum.photos/id/991/1200/800.jpg?hmac=QqTDcmXALzozseFSjJSWKJCAW5XEtIxaqraFdrVtepA",
  "https://fastly.picsum.photos/id/653/1200/800.jpg?hmac=yFq9UpHxYwHfjOL2I2aU6IakoT293A9iUOCymby-lA4",
  "https://fastly.picsum.photos/id/626/1200/800.jpg?hmac=Y-Eh8yJygVI2EYZ0GyhC9NlGiQhhIUXqvcb2U4B8MBI",
];

const imgCarrousel = document.getElementById("carrousel-img");

let index = 0;

imgCarrousel.setAttribute("src", imgArray[index]);

function next() {
  if (index !== imgArray.length - 1) {
    index++;
  } else {
    index = 0;
  }
  imgCarrousel.setAttribute("src", imgArray[index]);
}

function previus() {
  if (index !== 0) {
    index--;
  } else {
    index = imgArray.length - 1;
  }
  imgCarrousel.setAttribute("src", imgArray[index]);
}

setInterval(() => {
  next();
}, 2000);

async function handleForms(event) {
  event.preventDefault();
  const cepP = document.querySelector("#cepP");
  const logradouro = document.querySelector("#logradouro");
  const bairro = document.querySelector("#bairro");
  const localidade = document.querySelector("#localidade");
  const estado = document.querySelector("#estado");

  const cep = document.forms.cadastro.cep.value;

  const responseCep = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const objetoCep = await responseCep.json();

  cepP.innerText = `CEP: ${objetoCep.cep}`;
  logradouro.innerText = `Logradouro: ${objetoCep.logradouro}`;
  bairro.innerText = `Bairro: ${objetoCep.bairro}`;
  localidade.innerText = `Localidade: ${objetoCep.localidade}`;
  estado.innerText = `Estado: ${objetoCep.uf}`;
  console.log(objetoCep);
}
