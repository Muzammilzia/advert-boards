"use client";

import Link from "next/link";
import { useState } from "react";
import { useTeam, type Employee } from "../../../../market/team";
import s from "../team.module.css";

export default function Employees() {
  const { employees, roles, base, save } = useTeam();
  const [draft, setDraft] = useState<Employee>();
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const filtered = employees.filter(e => (e.name + " " + e.email).toLowerCase().includes(query.trim().toLowerCase()));

  function edit(person?: Employee) {
    setDraft(person);
    setError("");
  }

  return <div className={s.team}>
    {draft ? <form className={s.panel} onSubmit={event => {
      event.preventDefault();
      const person = { ...draft, name: draft.name.trim(), email: draft.email.trim().toLowerCase() };
      if (!person.name) return setError("Enter an employee name.");
      if (employees.some(e => e.id !== person.id && e.email === person.email)) return setError("This email already belongs to an employee.");
      save({ employees: person.id ? employees.map(e => e.id === person.id ? person : e)
        : [...employees, { ...person, id: crypto.randomUUID() }] });
      edit();
      setQuery("");
    }}>
      <h2>{draft.id ? "Edit employee" : "Add employee"}</h2>
      <div className={s.fields}>
        <label>Full name<input required maxLength={80} value={draft.name} onChange={e => setDraft({...draft, name:e.target.value})}/></label>
        <label>Email<input required type="email" value={draft.email} onChange={e => setDraft({...draft, email:e.target.value})}/></label>
        <label>Role<select required value={draft.roleId} onChange={e => setDraft({...draft, roleId:e.target.value})}>
          {roles.map(role => <option key={role.id} value={role.id}>{role.name}</option>)}
        </select></label>
        <label>Status<select value={draft.active ? "Active" : "Inactive"} onChange={e => setDraft({...draft, active:e.target.value === "Active"})}>
          <option>Active</option><option>Inactive</option>
        </select></label>
      </div>
      {error && <p role="alert">{error}</p>}
      <div className={s.tools}><button className={s.primary}>Save employee</button><button type="button" onClick={() => edit()}>Cancel</button></div>
    </form> : <>
      <div className={s.tools}>
        <input type="search" aria-label="Search employees" placeholder="Search by name or email" value={query} onChange={e => setQuery(e.target.value)}/>
        <Link href={base + "/roles-and-permissions"}>Manage roles</Link>
        <button className={s.primary} onClick={() => edit({ id:"", name:"", email:"", roleId:"viewer", active:true })}>Add employee</button>
      </div>
      <div className={s.panel}>
        {!filtered.length && (employees.length ? "No matching employees." : "Add your first employee to assign a role.")}
        {filtered.map(e => <div key={e.id} className={s.row}>
          <div><strong>{e.name}</strong><small>{e.email}</small></div>
          <span>{roles.find(role => role.id === e.roleId)?.name}</span>
          <span className={s.badge} data-active={e.active}>{e.active ? "Active" : "Inactive"}</span>
          <button aria-label={"Edit " + e.name} onClick={() => edit(e)}>Edit</button>
        </div>)}
      </div>
    </>}
    <small>Demo only. Employee details stay in this tab. No invitations are sent.</small>
  </div>;
}
