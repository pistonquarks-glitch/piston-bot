# Piston Bot — Prueba rápida en 1 comando

Igual que instalar una herramienta tipo Claude Code: un solo comando, sin descargar ZIPs a mano.

## Requisitos

- Node.js 18 o superior (`node --version`)
- Internet solo para la primera descarga con `npx` y para usar el simulador web

## Paso 1 — Crear tu demo

```bash
npx github:pistonquarks-glitch/piston-bot init
```

Crea la carpeta `piston-bot-demo/` con:

- `config.json` — nombre, rubro, WhatsApp y tono de tu negocio (edítalo)
- `mensajes-ejemplo.json` — conversaciones de ejemplo
- `.env.example` — variables para la activación completa en tu PC
- `LEEME-PRUEBA.md` — siguiente paso guiado

Carpeta personalizada: `npx github:pistonquarks-glitch/piston-bot init --dir mi-negocio`

## Paso 2 — Probar la IA sin pagar

Abre el simulador oficial y conversa como un cliente real:
https://pistonquarks.store/piston-bot-simulator

## Paso 3 — Revisar tu PC

```bash
npx github:pistonquarks-glitch/piston-bot doctor
```

## Qué hace Piston Bot en vivo

- Atiende WhatsApp 24/7: responde preguntas frecuentes y califica clientes.
- Registra pedidos en Excel y muestra ingresos en un dashboard.
- Lee comprobantes e imágenes con OCR (Plan 3 y licencias con escáner).
- Panel propio con historial, mensajes programados y multi-sesión.
- Elige nube gestionada (nosotros lo operamos) o privacidad máxima en tu PC.

Planes, precios y activación: https://pistonquarks.store/piston-bot

> Nota: la carpeta demo local prepara tu configuración; el motor comercial completo (número vinculado, panel y cerebro IA) se activa según el plan elegido en la página oficial.
