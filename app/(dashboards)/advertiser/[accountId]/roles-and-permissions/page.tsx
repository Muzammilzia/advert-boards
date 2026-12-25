"use client";

import Link from "next/link";
import { useState } from "react";
import { areas, useTeam, type Role, type Access } from "../../../../market/team";
import s from "../team.module.css";

export default function Roles() {
  const { roles, employees, base, save } = useTeam();
  const [draft, setDraft] = useState<Role>();
  const [error, setError] = useState("");

  return <div className={s.team}>
    {draft ? <form className={s.panel} onSubmit={event => {
      event.preventDefault();
      const name = draft.name.trim();
      if (!name || roles.some(r => r.id !== draft.id && r.name.toLowerCase() === name.toLowerCase())) {
        return setError("Enter a unique role name.");
      }
      const role = { ...draft, name, id: draft.id || crypto.randomUUID() };
      save({ roles: draft.id ? roles.map(r => r.id === role.id ? role : r) : [...roles, role] });
      setDraft(undefined);
      setError("");
    }}>
      <h2>{draft.id ? "Edit role" : "Create role"}</h2>
      <label>Role name<input required maxLength={48} value={draft.name} onChange={e => setDraft({...draft, name:e.target.value})}/></label>
      <p>Manage includes viewing and making changes. Editing this role updates everyone assigned to it.</p>
      {areas.map(area => <label key={area} className={s.permission}>{area}
        <select value={draft.permissions[area]} onChange={e => setDraft({...draft,
          permissions: {...draft.permissions, [area]: e.target.value as Access} })}>
          <option>None</option><option>View</option><option>Manage</option>
        </select>
      </label>)}
      {error && <p role="alert">{error}</p>}
      <div className={s.tools}>
        <button className={s.primary}>Save role</button>
        <button type="button" onClick={() => { setDraft(undefined); setError(""); }}>Cancel</button>
      </div>
    </form> : <>
      <div className={s.tools}>
        <Link href={base + "/employees"}>Manage employees</Link>
        <button className={s.primary} onClick={() => setDraft({id:"", name:"",
          permissions: Object.fromEntries(areas.map(a => [a, "None"])) as Role["permissions"]})}>Create role</button>
      </div>
      <div className={s.grid}>
        {roles.map(role => {
          const count = employees.filter(e => e.roleId === role.id).length;
          return <section className={s.panel} key={role.id}>
            <h2>{role.name}</h2>
            <small>{count} {count === 1 ? "employee" : "employees"}</small>
            <dl>{areas.map(area => <div className={s.permission} key={area}>
              <dt>{area}</dt><dd className={s.badge} data-active={role.permissions[area] !== "None"}>{role.permissions[area]}</dd>
            </div>)}</dl>
            <button aria-label={"Edit " + role.name} onClick={() => setDraft(role)}>Edit role</button>
          </section>;
        })}
      </div>
    </>}
    <small>Demo only. Permissions are saved in this tab and do not restrict access yet.</small>
  </div>;
}
