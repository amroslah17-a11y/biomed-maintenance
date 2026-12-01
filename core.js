/* SPDX-License-Identifier: MIT */
(function (root) {
  const fields = ['id', 'name', 'location', 'due', 'status'];
  function validate(item) {
    if (!item || fields.some(k => typeof item[k] !== 'string' || !item[k].trim())) throw new Error('All fields are required.');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.due) || Number.isNaN(Date.parse(item.due + 'T00:00:00Z')) || new Date(item.due + 'T00:00:00Z').toISOString().slice(0,10) !== item.due) throw new Error('Invalid date.');
    if (!['active', 'out-of-service'].includes(item.status)) throw new Error('Invalid status.');
    return Object.fromEntries(fields.map(k => [k, item[k].trim()]));
  }
  function urgency(item, today) {
    if (item.status === 'out-of-service') return 'out-of-service';
    const days = Math.round((Date.parse(item.due + 'T00:00:00Z') - Date.parse(today + 'T00:00:00Z')) / 86400000);
    return days < 0 ? 'overdue' : days <= 30 ? 'due-soon' : 'scheduled';
  }
  function csv(items) {
    const cell = v => '"' + (/^[=+@\-\t\r\n]/.test(String(v).trimStart()) ? "'" : '') + String(v).replaceAll('"', '""') + '"';
    return [fields, ...items.map(i => fields.map(k => i[k]))].map(row => row.map(cell).join(',')).join('\r\n');
  }
  const api = {validate, urgency, csv};
  if (typeof module !== 'undefined') module.exports = api;
  else root.Biomed = api;
})(typeof window !== 'undefined' ? window : {});
