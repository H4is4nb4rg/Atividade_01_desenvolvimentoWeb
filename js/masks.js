document.addEventListener('DOMContentLoaded', () => {
  const cpf = document.getElementById('cpf');
  const telefone = document.getElementById('telefone');
  const cep = document.getElementById('cep');
  const form = document.getElementById('cadastroForm');

  const mask = (el, pattern) => {
    el.addEventListener('input', () => {
      let i = 0;
      const v = el.value.replace(/\D/g, '');
      el.value = pattern.replace(/#/g, _ => v[i++] || '');
    });
  };

  if (cpf) mask(cpf, '###.###.###-##');
  if (telefone) mask(telefone, '(##) #####-####');
  if (cep) mask(cep, '#####-###');

  // Validação simples
  if (form) {
    form.addEventListener('submit', (e) => {
      if (!cpf.value || cpf.value.length < 14) {
        alert('Por favor, insira um CPF válido.');
        e.preventDefault();
      } else {
        alert('Cadastro enviado com sucesso!');
      }
    });
  }
});
