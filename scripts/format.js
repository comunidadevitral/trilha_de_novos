/**
 * Módulo de formatação leve de texto.
 *
 * Interface: format(texto: string): string
 *
 * Converte marcações leves usadas no dados/conteudo.json (ou passos.json)
 * em HTML:
 *   - **negrito** → <strong>negrito</strong>
 *   - *itálico* → <em>itálico</em>
 *   - ### texto → <strong>texto</strong> (no início de linha)
 *   - \n → <br>
 *
 * É uma função pura: mesma entrada, mesma saída, sem efeitos colaterais.
 * Fácil de testar isoladamente.
 */

function format(texto) {
  if (!texto) return texto;
  return String(texto)
    .replace(/### (.+)/g, '<strong>$1</strong>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\n/g, '<br>');
}

module.exports = { format };
