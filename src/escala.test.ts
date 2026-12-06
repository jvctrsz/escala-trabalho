// Rodar com: npm test
import { diasDoMes, diasDaFolga, escalaDoDia, fimDoPeriodo, listarDias, melhoresFolgas, somarDias } from './escala.ts'

const ok = (cond: boolean, msg: string) => {
  if (!cond) throw new Error(msg)
}

// Segunda 07/12/2026 trabalhou nas duas.
const seg = '2026-12-07'
ok(escalaDoDia('2026-12-07', seg, seg) === 'ambos', 'segunda: ambos')
ok(escalaDoDia('2026-12-08', seg, seg) === 'folga', 'terça: folga')
ok(escalaDoDia('2026-12-09', seg, seg) === 'upa', 'quarta: UPA')
ok(escalaDoDia('2026-12-10', seg, seg) === 'utc', 'quinta: UTC')
ok(escalaDoDia('2026-12-13', seg, seg) === 'ambos', 'domingo: ambos (6 dias)')
// Datas anteriores ao último dia também seguem o ciclo.
ok(escalaDoDia('2026-12-04', seg, seg) === 'utc', 'sexta anterior: UTC')
// Virada de mês/ano.
ok(escalaDoDia('2027-01-01', '2026-12-30', '2026-12-30') === 'upa', 'virada de ano')

ok(fimDoPeriodo('2026-12-06') === '2027-03-06', 'fim = +3 meses')
const dias = listarDias('2026-12-06', fimDoPeriodo('2026-12-06'))
ok(dias[0] === '2026-12-06' && dias.at(-1) === '2027-03-06', 'limites do período')
ok(dias.length === 91, `91 dias, veio ${dias.length}`)
ok(somarDias('2026-12-31', 1) === '2027-01-01', 'somarDias vira o ano')
ok(diasDoMes(2027, 1).length === 28 && diasDoMes(2027, 1)[0] === '2027-02-01', 'fevereiro/2027')


// Folgas com UTC e UPA na segunda 07/12:
// seg 07h → ter 07h trabalha; ter 07h → qua 19h livre (36h); qua 19h → qui 19h trabalha (UPA + UTC);
// qui 19h → sex 19h livre (24h); sex 19h → sáb 07h UPA; sáb 07h → dom 07h livre (24h).
const horas = (data: string, hora: number) => Date.parse(data) / 3_600_000 + hora
const folgas = melhoresFolgas('2026-12-08', '2026-12-12', seg, seg)
ok(folgas[0].inicio === horas('2026-12-08', 7) && folgas[0].fim === horas('2026-12-09', 19), 'maior folga: ter 07h → qua 19h')
ok(folgas.length === 3, `3 folgas, veio ${folgas.length}`)
ok(folgas.every((folga) => folga.fim - folga.inicio === 24 || folga === folgas[0]), 'demais folgas de 24h')
ok(diasDaFolga(folgas[0]).join() === '2026-12-08,2026-12-09', 'maior folga alcança terça e quarta')
ok(diasDaFolga({ inicio: horas('2026-12-10', 19), fim: horas('2026-12-11', 0) }).join() === '2026-12-10', 'termina à meia-noite')


// Num período, a melhor folga é a com mais horas dentro dele (não uma que começa antes).
const doPeriodo = melhoresFolgas('2026-12-13', '2026-12-20', '2026-12-05', '2026-12-05')
ok(doPeriodo[0].inicio >= horas('2026-12-13', 0), 'melhor folga começa dentro do período')

console.log('escala: ok')
