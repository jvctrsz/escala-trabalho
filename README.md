# Agenda de Escalas

Mostra num calendário os dias de trabalho em dois empregos e as melhores folgas.

| Serviço | Horário        | Ciclo                                |
| ------- | -------------- | ------------------------------------ |
| UTC     | 07h → 19h      | trabalha 1 dia, folga 2              |
| UPA     | 19h → 07h (+1) | trabalha 1 dia, folga 1              |

## Como usar

1. Informe o último dia de trabalho na UTC e na UPA (fica salvo no navegador).
2. O calendário mostra os próximos 3 meses com cada escala colorida.
3. Toque num dia para ver se trabalha; toque num dia depois dele para ver um período.
4. "Melhores folgas" lista os maiores tempos livres entre plantões no dia/período escolhido.

## Desenvolvimento

```sh
npm install
npm run dev    # servidor local
npm test       # testes da lógica da escala (Node 22.18+)
npm run build  # build de produção (usado pela Vercel)
```

A lógica fica em `src/escala.ts`; as telas em `src/components/`.
