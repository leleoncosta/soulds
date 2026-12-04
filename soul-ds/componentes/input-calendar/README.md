# InputCalendar — Soul DS

Campo de formulário composto para inserção e seleção de datas via calendário. Reaproveita
diretamente os componentes `Input` e `Calendario` da Soul DS.

## 📋 Estados

| Estado (`state`) | Dimensão no Figma | Comportamento |
|---|---|---|
| `inativo` | 275×58 | Campo de texto (`Input`) fechado com botão de calendário (`16×16`) à direita |
| `ativo` | 275×305 | Campo de texto com o `Calendario` aberto logo abaixo (`gap: 0`) em `view="day"` |

> A propriedade de estado no Figma foi padronizada de `status` para `state` (CMP-4).

## 📖 Uso

```tsx
import { InputCalendar } from '@/componentes/input-calendar'

// Não controlado (abre/fecha automaticamente ao clicar no ícone ou pressionar ↓)
<InputCalendar label="Data de nascimento" obrigatorio />

// Controlado
const [data, setData] = useState<Date | undefined>()
<InputCalendar
  label="Agendamento"
  value={data}
  onChange={setData}
  minDate={new Date()}
/>

// Com validação de erro
<InputCalendar
  label="Data de retorno"
  error
  hint
  textoAuxiliar="Informe uma data válida"
/>
```

## 🎨 Props

### `label: string`

Rótulo do campo. **Sempre obrigatório** — nunca use `placeholder` como substituto.

### `hasLabel?: boolean`

Exibe o rótulo visivelmente (`true` por padrão). Quando `false`, mantém o `<label>` acessível via
`sr-only`.

### `obrigatorio?: boolean`

Adiciona asterisco visual, `required` e `aria-required="true"`.

### `value?: Date` / `defaultValue?: Date` / `onChange?: (date: Date | undefined) => void`

Controla ou inicializa a data selecionada. O texto do campo é formatado e validado em `dd/mm/aaaa`
(`pt-BR`).

### `minDate?: Date` / `maxDate?: Date`

Restringe datas selecionáveis no `Calendario` e na digitação manual.

### `state?: InputCalendarState` / `defaultState?: InputCalendarState` / `onStateChange?: (state: InputCalendarState) => void`

- Tipo: `'inativo' | 'ativo'`
- Padrão: `'inativo'` (não controlado quando `state` não é passado).

### `error?: boolean` / `hint?: boolean` / `textoAuxiliar?: string` / `disabled?: boolean` / `placeholder?: string`

Repassados ao componente interno `Input`. Quando `disabled` é `true`, o botão de calendário também
fica desabilitado e o popover permanece fechado.

## ♿ Acessibilidade

- Herda todas as garantias do `Input`: `<label htmlFor>`, `required` + `aria-required`,
  `aria-invalid`, `aria-describedby` e `role="alert"` em erros.
- O botão de calendário é um `<button type="button">` real (fora de elementos `aria-hidden`), com
  `aria-label` dinâmico (`"Abrir calendário"` / `"Fechar calendário"`), `aria-expanded`,
  `aria-haspopup="dialog"` e `aria-controls` apontando para o diálogo do calendário.
- O painel aberto possui `role="dialog"` e `aria-label="Seletor de data"`, iniciando sempre em
  `view="day"`.
- Teclado: `ArrowDown` no campo abre o calendário; `Escape` fecha o calendário e devolve o foco ao
  botão disparador; clicar fora também fecha o painel.
- `:focus-visible` no botão disparador usa `var(--color-ring)`.

## 🎨 Tokens e Customização

```css
--color-primary             /* borda/brilho no estado ativo e hover do ícone */
--color-foreground          /* cor padrão do ícone de calendário */
--color-error               /* cor do ícone no estado de erro */
--color-muted-foreground    /* cor do ícone quando desabilitado */
--color-ring                /* outline de foco no botão disparador */
--radius-2
--spacing-0 / -2 / -4 / -6 / -16 / -24 / -28 / -36
```

Ícone padrão resolvido via `find-icon.mjs`: `mv-basico/agenda/calendario`.

## 📝 Regras (copiadas de `components.json`)

**must:**
- Combinar com calendario para seleção de data — inferido da composição do nome; não há Diretrizes no Figma para confirmar

**mustNot:**
- _(nenhuma regra proibitiva adicional registrada no contrato; herda as regras de `Input` e `Calendario`)_

## 🚨 Pendências conhecidas

- Herda do `Calendario` o locale fixo `pt-BR` e a ausência de navegação por setas entre os dias da grade.
- Não possui máscara automática de digitação (valida o formato completo `dd/mm/aaaa` ao digitar ou preenche automaticamente via `Calendario`).

## 📝 Referências

- [Componentes.json](../../data/components.json) — Contrato e status
- [Input](../input/README.md) — Componente interno de campo de texto
- [Calendario](../calendario/README.md) — Componente interno seletor de data
- [WCAG Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/) — Padrões acessibilidade
