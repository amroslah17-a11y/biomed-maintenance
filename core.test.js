const test=require('node:test'),assert=require('node:assert/strict');
const {validate,urgency,csv}=require('./core');
const asset={id:'A1',name:'Monitor',location:'Lab',due:'2026-12-02',status:'active'};
test('maintenance date boundaries',()=>{assert.equal(urgency(asset,'2026-12-03'),'overdue');assert.equal(urgency(asset,'2026-12-02'),'due-soon');assert.equal(urgency(asset,'2026-11-02'),'due-soon');assert.equal(urgency(asset,'2026-11-01'),'scheduled');assert.equal(urgency({...asset,status:'out-of-service'},'2026-12-03'),'out-of-service');});
test('rejects impossible dates and incomplete records',()=>{assert.throws(()=>validate({...asset,due:'2026-02-30'}));assert.throws(()=>validate({...asset,id:' '}));assert.throws(()=>validate({...asset,status:'broken'}));assert.equal(validate({...asset,id:' A1 '}).id,'A1');});
test('CSV escapes embedded quotes and neutralizes spreadsheet formulas',()=>{const text=csv([{...asset,name:'=HYPERLINK("x")'}]);assert.ok(text.includes('"\'=HYPERLINK(""x"")"'));assert.equal(text.split('\r\n').length,2);});
