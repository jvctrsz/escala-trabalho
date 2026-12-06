// Rodar com: npm test
import { diasDoMes, escalaDoDia, fimDoPeriodo, listarDias, somarDias } from './escala.ts'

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

console.log('escala: ok')
