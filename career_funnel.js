/**
 * career_funnel.js
 *
 * Dominio y conteo del embudo por carrera y período de ingreso (línea de tiempo de Moodle).
 * En Odoo, res.partner.x_studio_periodo_de_matricula y x_studio_carrera son texto (char), no relaciones:
 * buscar por «x_studio_periodo_de_matricula.name» hacía fallar la consulta (500) y el embudo salía vacío.
 * El estado del estudiante está en x_studio_student_status (activo, suspendido, graduado, retirado).
 */

function dominioFunnel(carrera, periodo) {
  return [
    ['x_studio_carrera', '=', carrera],
    ['x_studio_periodo_de_matricula', '=', periodo],
  ];
}

const CAMPOS_FUNNEL = ['id', 'x_studio_student_status'];

function contarFunnel(partners) {
  const lista = Array.isArray(partners) ? partners : [];
  const activo = (p) => String(p.x_studio_student_status || '').trim().toLowerCase() === 'activo';
  return { odoo_count: lista.length, odoo_active: lista.filter(activo).length };
}

module.exports = { dominioFunnel, contarFunnel, CAMPOS_FUNNEL };
