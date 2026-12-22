# Astral Compass

Subject: Desenvolvimento de Web App de Quiz de Astrologia e Quiromancia (Clone Astroline)

Contexto Visual e UI: "Crie um web app responsivo (mobile-first) de alta fidelidade inspirado no Astroline. O design deve ser minimalista e luxuoso, utilizando um tema escuro com paleta de cores: fundo verde-escuro profundo (#0B1416), acentos em dourado suave, branco e tons de teal. Use tipografia serifada elegante para títulos e sans-serif para textos de suporte."

Estrutura de Navegação e Fluxo: "Implemente um quiz multi-etapas com uma barra de progresso no topo. As transições entre telas devem ser suaves (fade-in/out ou slides laterais).

As etapas devem incluir:

Landing/Gênero: Seleção de Gênero (Feminino, Masculino, Não-binário) com ícones circulares elegantes.

Data de Nascimento: Seletores de estilo 'scroll' para Mês, Dia e Ano.

Hora de Nascimento: Seletor de Hora/Minuto/AM-PM com opção 'Não lembro'.

Local de Nascimento: Input de busca com preenchimento automático (mockup).

Tela de Carregamento Dinâmica: Animação de 'Mapeamento do gráfico de nascimento' com um círculo zodiacal girando e textos que aparecem sequencialmente (ex: Suas forças, seus desafios). Nessa Etapa  faz um cálculo de signo com uma animação, que resulta no símbolo astral no mapa astral, indicando logo abaixo o signo lunar, signo solar e ascendente

Resumo Astrológico: Card mostrando Signo Lunar, Signo Solar e Ascendente.

Status de Relacionamento: Lista de opções com ícones (Em um relacionamento, Solteiro, Complicado, etc.).

Objetivos de Vida: Seleção múltipla de cards (Carreira, Família, Saúde, Viagem).

Preferências Pessoais: Escolha de cor favorita e elemento da natureza.

Funcionalidade de Quiromancia (Palm Reading):

Uma tela que solicita acesso à câmera.

Um overlay de guia em formato de mão.

Efeito visual de 'scanning' (uma linha laser subindo e descendo sobre a imagem da mão).

Lógica de feedback: 'Analisando linhas da mão', 'Identificando montarias'.

Lead Generation: Campo para inserção de e-mail com disclaimer de privacidade.

Paywall/Oferta: Tela de checkout mostrando planos (1 semana, 2 semanas, 4 semanas) com selos de 'Mais popular' e garantias de segurança."

Componentes Técnicos e Interatividade:

"Utilize Tailwind CSS para estilização e Lucide React para ícones.

Gerencie o estado do quiz de forma global para que o usuário possa voltar e editar respostas.

Implemente componentes de feedback visual (efeitos de hover e clique nos botões).

A tela de 'Forecast Accuracy' deve ter um medidor circular que carrega de 0% a 100% de forma animada. Ela deve exibir uma animção de uma esfera que começa vazia e termina em 34%

Garanta que o layout seja perfeitamente adaptado para telas de smartphones (iPhone/Android)."

Instrução Adicional: "Não é necessário integrar uma API real de astrologia agora; use dados estáticos (mock data) para os signos e resultados, focando na perfeição da interface e na experiência do usuário (UX)."

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1f9353f2-d61b-4e95-b164-9e061f681188).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
