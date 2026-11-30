# Reclassificação pós-bancada — higiene do cadastro simulado

Após o PR #94 (itens **Must** da fila), esta frente trata defeitos que estavam como **Fora do escopo** em [`respostas-b01-b41.md`](respostas-b01-b41.md), mas são **higiene básica** do prontuário demo (`#/cadastro`, `#/meu-animal`).

| Item | Nova classificação | Nota |
|------|-------------------|------|
| B15 | Acatado (higiene) | PIN em banner; abas permanecem |
| B16 | Acatado (higiene) | Termo e filtro por `tutor_id`; API valida vínculo animal–tutor |
| B17 | Acatado (higiene) | `animal_id` obrigatório no termo |
| B18 | Acatado (higiene) | Nome trim; mensagem de erro correta |
| B19 | Acatado (higiene) | Telefone só dígitos, 10–15 |
| B20 | Acatado (higiene) | Normalização na API e login |
| B21 | Acatado (higiene) | Peso decimal (`double precision` + migração Drizzle) |
| B22 | Acatado (higiene) | Sexo fechado; data de nascimento ≤ hoje |
| B23 | Acatado (parcial) | Teto de duração e início não muito no passado — **não** é W-04 |
| B31–B32 | Acatado (Could painel) | Tipografia vazio + sem scroll na TV |
| B35 | Acatado (higiene) | PIN `type=password`; rate limit leve em `/tutor/acesso` |
| B40 | Acatado (higiene) | `title` e texto auxiliar em botões desabilitados |

**Permanecem fora / contestados:** B02, B24, ERP completo (W-04).

**Não commitar:** análises Mocha/Cleive (`analise-clinica-mocha*`, `_cleive_*`, `_md_to_docx.py`).
