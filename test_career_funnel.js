/**
 * test_career_funnel.js — node test_career_funnel.js (exit 0 = OK)
 * El embudo de la línea de tiempo busca por los campos de texto del contacto, sin «.name», y cuenta activos.
 */
const assert = require('assert');
const { dominioFunnel, contarFunnel, CAMPOS_FUNNEL } = require('./career_funnel');

const d = dominioFunnel('Técnico Superior en Soldadura', '2026-I');
assert.deepStrictEqual(d, [['x_studio_carrera', '=', 'Técnico Superior en Soldadura'], ['x_studio_periodo_de_matricula', '=', '2026-I']]);
assert.ok(d.every(([campo]) => !campo.includes('.')), 'ningún campo del dominio pasa por una relación');
assert.deepStrictEqual(CAMPOS_FUNNEL, ['id', 'x_studio_student_status']);

assert.deepStrictEqual(contarFunnel([
  { id: 1, x_studio_student_status: 'activo' }, { id: 2, x_studio_student_status: 'Activo ' },
  { id: 3, x_studio_student_status: 'graduado' }, { id: 4, x_studio_student_status: false }]), { odoo_count: 4, odoo_active: 2 });
assert.deepStrictEqual(contarFunnel([]), { odoo_count: 0, odoo_active: 0 });
assert.deepStrictEqual(contarFunnel(null), { odoo_count: 0, odoo_active: 0 });

const src = require('fs').readFileSync(require('path').join(__dirname, 'server.js'), 'utf8');
assert.ok(!src.includes("x_studio_periodo_de_matricula.name"), 'server.js ya no busca el período con .name');
assert.ok(src.includes('dominioFunnel(odooCareerName, intake_period)'), 'la ruta usa el dominio corregido');
console.log('test_career_funnel OK');
