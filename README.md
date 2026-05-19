# Caderno de Reflexao (extraido do APK)

Esta pasta contem a versao web extraida de:

- `C:\Users\jonys\Downloads\Phone Link\app-debug.apk`

## Novo fluxo de autenticacao

Menu inicial com 3 submenus:

1. `Criar conta`
- Campos: nome, password, confirmacao, email de recuperacao e lingua da conta.
- A app envia codigo de confirmacao por email.
- Em seguida, pede o codigo enviado.
- Depois da confirmacao: mostra `conta criada` e volta ao menu de login.

2. `Login`
- Campos: nome e password.
- Login valido abre a app na lingua escolhida na criacao da conta.

3. `Recuperar conta`
- Campos: nome e email.
- A app envia codigo provisorio por email.
- Em seguida, pede codigo provisorio + nova password + confirmacao.
- Depois de concluir: volta ao menu principal de login.

## Password visivel

Todos os campos de password incluem botao `Ver/Ocultar`.

## Nota tecnica sobre email

O envio e feito pelo cliente de email do dispositivo (`mailto:`), com codigo e link pre-preenchidos.
