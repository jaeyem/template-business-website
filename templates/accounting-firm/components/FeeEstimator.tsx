"use client";

import { useId, useState } from "react";

const entities = [
  { id: "sole", label: "Sole proprietor or single-member LLC", base: 250, ret: 650 },
  { id: "scorp", label: "S corporation", base: 350, ret: 1400 },
  { id: "partner", label: "Partnership or multi-member LLC", base: 375, ret: 1600 },
  { id: "nonprofit", label: "Nonprofit", base: 400, ret: 1200 },
];

const round = (n: number) => Math.round(n / 25) * 25;
const fmt = (n: number) => `$${n.toLocaleString("en-US")}`;

/** Rough monthly package estimate. Illustrative numbers only. */
export function FeeEstimator() {
  const id = useId();
  const [entity, setEntity] = useState("scorp");
  const [tx, setTx] = useState(150);
  const [staff, setStaff] = useState(4);
  const [payroll, setPayroll] = useState(true);

  const e = entities.find((x) => x.id === entity)!;
  const books = e.base + Math.max(0, tx - 100) * 0.9;
  const pay = payroll && staff > 0 ? 95 + staff * 9 : 0;
  const monthly = books + pay + e.ret / 12;
  const low = round(monthly * 0.92);
  const high = round(monthly * 1.1);

  return (
    <div className="est">
      <div className="est__form">
        <div className="est__field">
          <label htmlFor={`${id}-entity`}>Business type</label>
          <select id={`${id}-entity`} value={entity} onChange={(ev) => setEntity(ev.target.value)}>
            {entities.map((x) => (
              <option key={x.id} value={x.id}>
                {x.label}
              </option>
            ))}
          </select>
        </div>
        <div className="est__field">
          <label htmlFor={`${id}-tx`}>
            Bank and card transactions a month <output htmlFor={`${id}-tx`}>{tx}</output>
          </label>
          <input id={`${id}-tx`} type="range" min={25} max={600} step={25} value={tx} onChange={(ev) => setTx(Number(ev.target.value))} />
        </div>
        <div className="est__field est__field--row">
          <label className="est__check">
            <input type="checkbox" checked={payroll} onChange={(ev) => setPayroll(ev.target.checked)} />
            Include payroll
          </label>
          <div className="est__stepper" aria-disabled={!payroll}>
            <button type="button" disabled={!payroll || staff <= 1} onClick={() => setStaff((s) => s - 1)} aria-label="Fewer employees">
              −
            </button>
            <span aria-live="polite">
              {staff} {staff === 1 ? "employee" : "employees"}
            </span>
            <button type="button" disabled={!payroll || staff >= 50} onClick={() => setStaff((s) => s + 1)} aria-label="More employees">
              +
            </button>
          </div>
        </div>
      </div>
      <div className="est__out" aria-live="polite">
        <p className="est__label">Estimated monthly package</p>
        <p className="est__range">
          {fmt(low)} – {fmt(high)}
        </p>
        <table className="est__table">
          <tbody>
            <tr>
              <th scope="row">Bookkeeping</th>
              <td>{fmt(round(books))}</td>
            </tr>
            <tr>
              <th scope="row">Payroll</th>
              <td>{pay ? fmt(round(pay)) : "None"}</td>
            </tr>
            <tr>
              <th scope="row">Year-end return, spread monthly</th>
              <td>{fmt(round(e.ret / 12))}</td>
            </tr>
          </tbody>
        </table>
        <p className="est__fine">An estimate to help you budget. We confirm a fixed fee after a free 30-minute call.</p>
      </div>
    </div>
  );
}
