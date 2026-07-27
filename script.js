const formulario = document.querySelector("#form-whatsapp");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nome = document.querySelector("#nome").value.trim();

  const assunto = document.querySelector("#assunto").value;

  const mensagem = document.querySelector("#mensagem").value.trim();

  const textoMensagem = `Olá, meu nome é ${nome} 
Assunto: ${assunto}
Mensagem: ${mensagem}`;

  const mensagemCodificada = encodeURIComponent(textoMensagem);

  const numeroWhatsApp = "5581992949766";

  const linkWhatsApp = `https://wa.me/${numeroWhatsApp}?text=${mensagemCodificada}`;

  window.open(linkWhatsApp, "_blank");

    formulario.reset();
});
