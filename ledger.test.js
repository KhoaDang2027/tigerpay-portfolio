const test = require("node:test");
const assert = require("node:assert/strict");
const { applyTransfer, initialWallet, parseAmount } = require("./ledger");
test("parses exact integer cents and rejects invalid formats", () => {
  assert.equal(parseAmount("10.09"),1009);
  assert.ok(Number.isNaN(parseAmount("1e3")));
  assert.ok(Number.isNaN(parseAmount("9.999")));
});
test("updates the balance without mutating the original state", () => {
 const x=applyTransfer(initialWallet,{id:"x",kind:"top-up",cents:125});
 assert.equal(x.balance,12625);
 assert.equal(initialWallet.balance,12500);
});
test("withdrawals cannot overdraw", () => {
 assert.throws(()=>applyTransfer(initialWallet,{id:"w",kind:"withdrawal",cents:12501}), /Insufficient/);
});
test("replaying an identical ID has no effect; changing its payload fails", () => {
 const req={id:"first",kind:"withdrawal",cents:51};
 const wallet=applyTransfer(initialWallet,req);
 assert.equal(applyTransfer(wallet,req),wallet);
 assert.throws(()=>applyTransfer(wallet,{...req,cents:52}),/already used/);
});
test("rejects fractional and unsafe amounts", () => {
 for (const cents of [1.2,0,NaN,Number.MAX_SAFE_INTEGER+1]) assert.throws(()=>applyTransfer(initialWallet,{id:"n",kind:"top-up",cents}));
});
