/**
 * test_mora.js — node test_mora.js (exit 0 = OK)
 * Mora = factura publicada, con saldo y vencida más allá de la gracia. Canceladas y borradores no cuentan.
 */
const assert = require('assert');
const fs = require('fs');
const path = require('path');
const { cuentaComoMora } = require('./mora');

const umbral = new Date('2026-12-27T00:00:00');
const f = (x) => ({ state: 'posted', invoice_date_due: '2026-10-15', amount_residual: 169.59, ...x });

assert.strictEqual(cuentaComoMora(f(), umbral), true, 'publicada, vencida y con saldo');
assert.strictEqual(cuentaComoMora(f({ state: 'cancel' }), umbral), false, 'cancelada con saldo');
assert.strictEqual(cuentaComoMora(f({ state: 'draft' }), umbral), false, 'borrador');
assert.strictEqual(cuentaComoMora(f({ amount_residual: 0 }), umbral), false, 'pagada');
assert.strictEqual(cuentaComoMora(f({ invoice_date_due: '2026-12-28' }), umbral), false, 'dentro de la gracia');
assert.strictEqual(cuentaComoMora(f({ invoice_date_due: '2027-01-30' }), umbral), false, 'por vencer');
assert.strictEqual(cuentaComoMora(f({ invoice_date_due: false }), umbral), false, 'sin vencimiento');
assert.strictEqual(cuentaComoMora(null, umbral), false);
// Una cancelada no tapa una deuda real.
assert.strictEqual([f({ state: 'cancel' }), f()].some((i) => cuentaComoMora(i, umbral)), true);

// Las dos rutas (individual y por lote) usan esta regla y no otra propia.
const src = fs.readFileSync(path.join(__dirname, 'server.js'), 'utf8');
assert.strictEqual((src.match(/filter\(inv => cuentaComoMora\(inv, overdueThreshold\)\)/g) || []).length, 2, 'status y status/bulk');
assert.ok(!src.includes("inv.state !== 'paid'"), 'sin la regla anterior');
console.log('test_mora OK');
