🔧 Regra Obrigatória para Geração com Amazon Q

Sempre que o Amazon Q for solicitado para gerar componentes, tipos, hooks, serviços, mocks, contextos ou utilidades, ele deve seguir obrigatoriamente:

✔️ 1. Verificar automaticamente se existe um arquivo de modelo dentro de src/models/

Se existir:

Usar exatamente os tipos e propriedades já definidos.

criar campos adicionais mas antes mostrar para usuario o que vai ser adicionado e justificar o motivo.

Manter coerência total com o modelo original.

✔️ 2. Caso o modelo não exista

Informar que o arquivo não está presente.

Sugerir criar o modelo antes de gerar qualquer outra estrutura.

✔️ 3. Criação de dados mockados

Só é permitida após confirmar o modelo existente.

Os mocks devem refletir 100% os campos do modelo real.

✔️ 4. Em caso de múltiplos modelos

O Amazon Q deve identificar automaticamente o mais relevante ao contexto da solicitação.
