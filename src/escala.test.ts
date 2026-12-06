// Rodar com: npm test
import { diasDoPeriodo, escalaDoDia } from './escala.ts'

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

const dias = diasDoPeriodo('2026-12-06')
ok(dias[0] === '2026-12-06', 'primeiro dia')
ok(dias.at(-1) === '2027-03-06', 'último dia = +3 meses')
ok(dias.length === 91, `91 dias, veio ${dias.length}`)

console.log('escala: ok')
