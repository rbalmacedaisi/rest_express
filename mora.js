/**
 * mora.js — regla única de mora sobre las facturas de cliente de Odoo.
 *
 * Solo cuenta una factura PUBLICADA (state = 'posted'), con saldo y vencida
 * antes del umbral de gracia. Las canceladas conservan en Odoo su
 * amount_residual aunque nadie las deba, y los borradores aún no se cobran:
 * ninguna de las dos bloquea al estudiante.
 */
function cuentaComoMora(inv, umbral) {
  return !!inv &&
    inv.state === 'posted' &&
    !!inv.invoice_date_due &&
    new Date(inv.invoice_date_due) < umbral &&
    inv.amount_residual > 0;
}

module.exports = { cuentaComoMora };
