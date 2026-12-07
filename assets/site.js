// Angelo Tech — comportamento mínimo da página de serviços.
// Tudo aqui é melhoria progressiva: sem JS, os links do WhatsApp funcionam
// e o botão flutuante fica sempre visível.
(function () {
  'use strict';

  // ano do rodapé
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = String(new Date().getFullYear());

  // Botão flutuante: some enquanto o CTA do hero ou o fechamento estão na tela,
  // para nunca haver dois botões de WhatsApp iguais lado a lado.
  var fab = document.getElementById('wa-float');
  if (!fab || !('IntersectionObserver' in window)) return;

  var alvos = [document.getElementById('hero-actions'), document.getElementById('contato')]
    .filter(Boolean);
  var visiveis = new Set();

  fab.classList.add('is-hidden');

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) visiveis.add(e.target);
      else visiveis.delete(e.target);
    });
    fab.classList.toggle('is-hidden', visiveis.size > 0);
  }, { threshold: 0 });

  alvos.forEach(function (el) { io.observe(el); });
})();
