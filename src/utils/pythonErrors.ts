export function translatePythonError(
  errorType?: string,
  errorMessage?: string,
  phase?: 'execution' | 'validation' | 'timeout' | 'engine',
  lineNumber?: number
): string {
  const lineSuffix = lineNumber ? ` (linha ${lineNumber})` : '';

  if (phase === 'timeout') {
    return (
      'Loop Infinito ou Processamento Excessivo: seu código demorou mais de 4 segundos para terminar e foi interrompido com segurança. ' +
      'Verifique se o seu laço `while` possui uma condição de parada que realmente muda a cada ciclo (ex.: incrementar um contador ou usar `break`).'
    );
  }

  if (phase === 'validation' && errorType === 'AssertionError') {
    return errorMessage
      ? `Teste da bancada falhou: ${errorMessage}`
      : 'Seu código executou sem erros de sintaxe, mas o resultado ainda não atendeu aos critérios esperados pelos testes automatizados. Revise a lógica de Entrada → Processamento → Saída.';
  }

  switch (errorType) {
    case 'IndentationError':
      return (
        `Erro de Indentação${lineSuffix}: em Python, blocos dentro de if, for, while, def ou class precisam de recuo consistente (use 4 espaços). ` +
        'Verifique se alguma linha está desalinhada ou faltando espaço após dois-pontos (:).'
      );
    case 'TabError':
      return (
        `Mistura de Tab e Espaços${lineSuffix}: você misturou TAB e espaços na indentação. Padronize usando 4 espaços.`
      );
    case 'SyntaxError':
      return (
        `Erro de Sintaxe${lineSuffix}: há algo escrito fora das regras do Python. ` +
        'Causas comuns: esqueceu os dois-pontos (:) no final de if/for/def, deixou parênteses/aspas abertas, ou usou `=` em vez de `==` em uma comparação.'
      );
    case 'NameError':
      return (
        `Nome Não Definido${lineSuffix}: você tentou usar uma variável ou função que ainda não existe (${errorMessage || 'verifique a grafia'}). ` +
        'Confira maiúsculas/minúsculas, acentos ou se a variável foi criada antes de ser lida.'
      );
    case 'ZeroDivisionError':
      return (
        `Divisão por Zero${lineSuffix}: o programa tentou dividir um número por 0 (ex.: calcular MTTR ou disponibilidade com total_falhas == 0). ` +
        'Use uma verificação `if divisor == 0:` ou `try/except ZeroDivisionError` antes de dividir.'
      );
    case 'TypeError':
      return (
        `Erro de Tipo${lineSuffix}: você tentou combinar ou operar tipos incompatíveis (por exemplo, somar texto ` +
        '`str` com número `int`/`float`, ou chamar algo que não é função). Converta com `int()`, `float()` ou `str()` quando necessário.'
      );
    case 'ValueError':
      return (
        `Erro de Valor${lineSuffix}: o tipo está correto, mas o valor recebido não é válido para a operação (ex.: int("abc") ou número negativo onde não faz sentido).`
      );
    case 'IndexError':
      return (
        `Índice Fora da Lista${lineSuffix}: você tentou acessar uma posição que não existe na lista. Lembre que em Python o primeiro item tem índice 0 e o último tem índice len(lista) - 1.`
      );
    case 'KeyError':
      return (
        `Chave Inexistente no Dicionário${lineSuffix}: a chave ${errorMessage || ''} não foi encontrada no dicionário. ` +
        'Use `dicionario.get("chave", valor_padrao)` ou verifique se o nome da chave está escrito exatamente igual.'
      );
    case 'AttributeError':
      return (
        `Atributo ou Método Inexistente${lineSuffix}: o objeto não possui o método ou atributo solicitado (${errorMessage || ''}). Verifique o tipo do dado ou a definição da classe.`
      );
    case 'RecursionError':
      return (
        `Recursão Infinita${lineSuffix}: uma função chamou a si mesma sem atingir um caso base de parada.`
      );
    default:
      if (phase === 'validation') {
        return `Erro durante a validação automatizada (${errorType || 'Erro'}): ${errorMessage || 'verifique se os nomes das variáveis e funções correspondem ao enunciado.'}`;
      }
      return `${errorType || 'Erro'}${lineSuffix}: ${errorMessage || 'verifique a lógica e tente novamente.'}`;
  }
}
