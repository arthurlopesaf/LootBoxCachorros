// Loot Box de Cachorros – complete os passos marcados com TODO.
// Teste no navegador com o console aberto (F12).

const URL_API = "https://dog.ceo/api/breeds/image/random";

// Elementos da tela (já prontos)
const carta = document.querySelector("#carta");
const foto = document.querySelector("#foto");
const raca = document.querySelector("#raca");
const raridade = document.querySelector("#raridade");
const mensagem = document.querySelector("#mensagem");
const botao = document.querySelector("#botao");

// TODO 1: buscar um cachorro na API e retornar a URL da imagem.
// - use fetch com await e um tempo limite: { signal: AbortSignal.timeout(8000) }
// - se resposta.ok for falso, lance um erro (throw new Error(...))
// - converta com await resposta.json()
// - se status não for "success", lance um erro
// - retorne o campo que contém a URL da imagem
async function buscarCachorro() {
  const resposta = await fetch(URL_API, {
    signal: AbortSignal.timeout(8000)
  });

  if (!resposta.ok) {
    throw new Error("Falha na requisição");
  }

  const dados = await resposta.json();

  if (dados.status !== "success") {
    throw new Error("A API não retornou sucesso");
  }
  return dados.message;
}


// TODO 2: descobrir a raça a partir da URL da imagem.
// Exemplo: https://images.dog.ceo/breeds/hound-afghan/n02088094_1003.jpg
// Resultado esperado: "hound (afghan)"; sem variação, só o nome: "pug"
// Dica: use split("/") e split("-")
function extrairRaca(url) {
  const partes = url.split("/")[4].split("-");
  
  if (partes.length > 1) {
    return `${partes[0]} (${partes[1]})`;
  }
  
  return partes[0];
}

// TODO 3: sortear a raridade com estas chances:
// comum 70% | raro 20% | épico 8% | lendário 2%
// Dica: Math.random() gera um número entre 0 e 1.
// Retorne um objeto, por exemplo: { classe: "epico", nome: "Épico" }
// As classes do CSS são: comum, raro, epico, lendario
function sortearRaridade() {
  const sorteio = Math.random();

  if (sorteio < 0.70) {
    return { classe: "comum", nome: "Comum" };
  } else if (sorteio < 0.90) {
    return { classe: "raro", nome: "Raro" };
  } else if (sorteio < 0.98) {
    return { classe: "epico", nome: "Épico" };
  } else {
    return { classe: "lendario", nome: "Lendário" };
  }
}

// Já pronta: espera a imagem carregar antes de revelar a carta
function carregarImagem(url) {
  return new Promise((resolve, reject) => {
    foto.onload = resolve;
    foto.onerror = () => reject(new Error("A imagem não carregou."));
    foto.src = url;
  });
}

// TODO 4: juntar tudo.
async function abrirPacote() {
  // a) desabilite o botão, coloque na carta as classes "carta fechada abrindo"
  //    (carta.className) e mostre "Abrindo..." na mensagem

  // b) busque o cachorro e espere a imagem carregar (carregarImagem)

  // c) preencha raça, raridade e o atributo alt da foto

  // d) revele a carta: carta.className = "carta revelada " + classe da raridade

  // TODO 5: envolva b, c e d em try/catch/finally.
  // - no catch: mensagem clara para o usuário e carta fechada
  // - no finally: reabilite o botão

  botao.disabled = true;

  carta.className = "carta fechada abrindo";
  mensagem.textContent = "Abrindo..."

  try {
    const url = await buscarCachorro();
    await carregarImagem(url);

    const nomeRaca = extrairRaca(url);
    const sorteio = sortearRaridade();

    raca.textContent = nomeRaca;
    raridade.textContent = sorteio.nome;
    foto.alt = `Foto de uma cachorro da raça ${nomeRaca}`;
    mensagem.textContent = "";

    carta.className = `carta revelada ${sorteio.classe}`;

  } catch (error) {
    mensagem.textContent = "Erro ao abrir o pacote";
    carta.className = "carta fechada";
    console.error(error);
  } finally {
    botao.disabled = false
  }
}

botao.addEventListener("click", abrirPacote);
