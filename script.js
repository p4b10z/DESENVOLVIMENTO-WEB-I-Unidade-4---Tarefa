let itens = [];

const formulario = document.getElementById('formulario');
const tabela = document.getElementById('tabelaItens');
const nomeInput = document.getElementById('nome');
const descricaoInput = document.getElementById('descricao');
const indiceEdicaoInput = document.getElementById('indiceEdicao');

formulario.addEventListener('submit', function (e) {
  e.preventDefault();

  const nome = nomeInput.value;
  const descricao = descricaoInput.value;
  const indice = indiceEdicaoInput.value;

  if (indice === '') {
    itens.push({ nome, descricao });
  } else {
    itens[indice] = { nome, descricao };
  }

  formulario.reset();
  indiceEdicaoInput.value = '';
  atualizarTabela();
});

function atualizarTabela() {
  tabela.innerHTML = '';
  itens.forEach((item, index) => {
    tabela.innerHTML += `
      <tr>
        <td>${item.nome}</td>
        <td>${item.descricao}</td>
        <td>
          <button class="btn-editar" onclick="editarItem(${index})">Editar</button>
          <button class="btn-apagar" onclick="apagarItem(${index})">Apagar</button>
        </td>
      </tr>
    `;
  });
}

function editarItem(index) {
  nomeInput.value = itens[index].nome;
  descricaoInput.value = itens[index].descricao;
  indiceEdicaoInput.value = index;
}

function apagarItem(index) {
  const confirmar = confirm('Tem certeza que deseja apagar este item?');
  if (confirmar) {
    itens.splice(index, 1);
    atualizarTabela();
  }
}
