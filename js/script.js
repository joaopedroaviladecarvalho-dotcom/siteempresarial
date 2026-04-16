function mostrarProduto() {
  let produto = document.getElementById("produto").value;
  let info = document.getElementById("infoProduto");

  if (produto == "") {
    info.innerHTML = "<h3>Detalhes do produto</h3><p>Selecione um produto para ver as informações.</p>";
    return;
  }
  if (produto == "pvd") {
    info.innerHTML = "<h3>Sistema de Gestão Comercial</h3><p>Controle de vendas, caixa e produtos.</p><p>Valor: R$ 299/mês</p><p>Prazo: 5 a 7 dias</p>";
  } 
  else if (produto = "estoque") {
    info.innerHTML = "<h3>Automação de estoque</h3><p>Controle de entrada e saída.</p><p>Valor: R$ 249/mês</p><p>Prazo: 4 a 8 dias</p>";
  } 
  else if (produto == "pagamentos") {
    info.innerHTML = "<h3>Integração com pagamentos</h3><p>PIX e maquininhas.</p><p>Valor: R$ 199/mês</p><p>Prazo: 3 a 5 dias</p>";
  } 
  else if (produto == "backup") {
    info.innerHTML = "<h3>Backup em Nuvem</h3><p>Proteção de dados.</p><p>Valor: R$ 149/mês</p><p>Prazo: 2 a 4 dias</p>";
  } 
  else if (produto == "rede") {
    info.innerHTML = "<h3>Monitoramento de Rede</h3><p>Segurança e estabilidade.</p><p>Valor: R$ 399/mês</p><p>Prazo: 5 a 10 dias</p>";
  } 
  else if (produto == "suporte") {
    info.innerHTML = "<h3>Suporte Técnico</h3><p>Atendimento especializado.</p><p>Valor: R$ 179/mês</p><p>Prazo: imediato</p>";
  }
}