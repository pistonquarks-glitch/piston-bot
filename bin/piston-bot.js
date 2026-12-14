#!/usr/bin/env node
'use strict';
const fs = require('fs');
const path = require('path');
const net = require('net');

const OFFICIAL = 'https://pistonquarks.store/piston-bot';
const SIMULATOR = 'https://pistonquarks.store/piston-bot-simulator';

function help() {
  console.log(`
Piston Bot — prueba rápida (Piston Quarks)

Uso:
  npx github:pistonquarks-glitch/piston-bot init [--dir mi-demo]
  npx github:pistonquarks-glitch/piston-bot doctor
  npx github:pistonquarks-glitch/piston-bot help

Comandos:
  init     Crea una carpeta demo con tu configuración de negocio lista para editar
  doctor   Revisa Node, carpeta escribible y puerto 2013
  help     Muestra esta ayuda

Página oficial (planes y activación): ${OFFICIAL}
Simulador con IA (sin pagar):        ${SIMULATOR}
`);
}

function writeIfNew(dir, name, content, force) {
  const file = path.join(dir, name);
  if (fs.existsSync(file) && !force) return false;
  fs.writeFileSync(file, content, 'utf8');
  return true;
}

function cmdInit(args) {
  const dirIdx = args.indexOf('--dir');
  const dirName = dirIdx >= 0 && args[dirIdx + 1] ? args[dirIdx + 1] : 'piston-bot-demo';
  const force = args.includes('--force');
  const dir = path.resolve(process.cwd(), dirName);
  fs.mkdirSync(dir, { recursive: true });

  const config = {
    negocio: 'Mi negocio (edítalo)',
    rubro: 'tienda',
    whatsapp: '',
    idioma: 'es-PE',
    tono: 'amable',
    plan: 'simulador-gratis',
    paginaOficial: OFFICIAL,
    simulador: SIMULATOR,
  };
  const envExample = [
    '# Copia estos valores a tu .env cuando actives la versión completa.',
    '# Nunca compartas tokens reales por chat.',
    'OPENWA_URL=http://127.0.0.1:2785',
    'OPENWA_API_KEY=',
    'OPENWA_SESSION=default',
    'OPENROUTER_API_KEY=',
    'PORT=2013',
    'ADMIN_BIND=127.0.0.1',
    'ADMIN_TOKEN=pon-un-token-largo-aleatorio',
    '',
  ].join('\n');
  const mensajes = [
    { cliente: 'Hola, ¿cuánto cuesta el producto?', bot: '¡Hola! Te ayudo de inmediato. ¿Qué producto buscas y para cuándo lo necesitas?' },
    { cliente: '¿Hacen envíos a mi distrito?', bot: 'Sí, coordinamos el envío al confirmar tu pedido. ¿Me pasas tu dirección?' },
    { cliente: 'Quiero hacer un pedido', bot: 'Perfecto. Te registro el pedido y te confirmo el total y la forma de pago.' },
  ];
  const leeme = `# Prueba de Piston Bot — tu espacio demo

Creado con: \`npx github:pistonquarks-glitch/piston-bot init\`

## Qué tienes aquí
- \`config.json\` — datos de tu negocio (edítalos: nombre, rubro, WhatsApp, tono).
- \`mensajes-ejemplo.json\` — conversaciones de ejemplo del estilo que responde el bot.
- \`.env.example\` — variables para cuando actives la versión completa en tu PC.

## Siguiente paso (2 minutos)
1. Abre el simulador con IA y prueba con tu rubro: ${SIMULATOR}
2. Edita \`config.json\` con el nombre y rubro de tu negocio.
3. Cuando quieras atender clientes reales, elige plan o licencia: ${OFFICIAL}

## Qué hace Piston Bot en vivo
- Responde y califica clientes por WhatsApp las 24 horas.
- Registra pedidos en Excel y muestra ventas en un dashboard.
- En Plan 3 lee comprobantes e imágenes (OCR) desde el mismo chat.
- Modalidad nube gestionada o privada en tu propia PC.

> Esta carpeta demo no incluye el motor comercial completo: la activación real (número vinculado, panel y cerebro IA) se hace desde la página oficial según el plan elegido.
`;

  const made = [];
  if (writeIfNew(dir, 'config.json', JSON.stringify(config, null, 2) + '\n', force)) made.push('config.json');
  if (writeIfNew(dir, '.env.example', envExample, force)) made.push('.env.example');
  if (writeIfNew(dir, 'mensajes-ejemplo.json', JSON.stringify(mensajes, null, 2) + '\n', force)) made.push('mensajes-ejemplo.json');
  if (writeIfNew(dir, 'LEEME-PRUEBA.md', leeme, force)) made.push('LEEME-PRUEBA.md');

  console.log(`\nPiston Bot listo en: ${dir}\n`);
  console.log(made.length ? `Archivos creados: ${made.join(', ')}` : 'La carpeta ya existía; usa --force para regenerar los archivos demo.');
  console.log('\nSiguiente paso:');
  console.log(`  1) Edita config.json con tu negocio`);
  console.log(`  2) Abre el simulador: ${SIMULATOR}`);
  console.log(`  3) Planes y activación: ${OFFICIAL}\n`);
}

function cmdDoctor() {
  const major = Number(process.versions.node.split('.')[0]);
  console.log(`Node.js: ${process.version} ${major >= 18 ? '(OK, se requiere 18+)' : '(INSTALA Node 18 o superior)'}`);
  try {
    fs.accessSync(process.cwd(), fs.constants.W_OK);
    console.log('Carpeta actual: escribible (OK)');
  } catch (e) {
    console.log('Carpeta actual: NO escribible, ejecuta init desde otra carpeta');
  }
  const server = net.createServer();
  server.once('error', (err) => {
    console.log(`Puerto 2013: ocupado (${err.code}) — el panel usará otro puerto al activar`);
    server.close();
  });
  server.once('listening', () => {
    console.log('Puerto 2013: libre (OK)');
    server.close();
  });
  server.listen(2013, '127.0.0.1');
}

const cmd = process.argv[2] || 'help';
const rest = process.argv.slice(3);
if (cmd === 'init') cmdInit(rest);
else if (cmd === 'doctor') cmdDoctor();
else if (cmd === 'help' || cmd === '--help' || cmd === '-h') help();
else {
  console.error(`Comando no reconocido: ${cmd}\n`);
  help();
  process.exit(1);
}
