import {useState} from 'react'
import * as XLSX from 'xlsx'
import jsPDF from 'jspdf'
import autoTable from 'jspdf-autotable'
import {t,MONTHS,formatDateTime} from './uz'
export const Modal=({title,children,onClose})=><div className="ov" onClick={onClose}><div className="md" onClick={e=>e.stopPropagation()}><div className="md-h"><h3>{title}</h3><button type="button" className="x" aria-label="×" onClick={onClose}>×</button></div>{children}</div></div>
export const Confirm=({onYes,onNo})=><Modal title={t.messages.confirmDelete} onClose={onNo}><p>{t.messages.confirmDeleteHint}</p><div className="row end"><button className="btn" onClick={onNo}>{t.actions.cancel}</button><button className="btn red" onClick={onYes}>{t.actions.delete}</button></div></Modal>
export const Select=({value,onChange,options,ph=t.placeholders.select,noEmpty})=><select value={value??''} onChange={e=>onChange(e.target.value)}>{!noEmpty&&<option value="">{ph}</option>}{options.map(o=><option key={o.value} value={o.value}>{o.label}</option>)}</select>
export function DateField({value,onChange}){
 const [y,m,d]=value.split('-').map(Number),yy=new Date().getFullYear()
 const set=(Y,M,D)=>onChange(`${Y}-${String(M).padStart(2,'0')}-${String(Math.min(D,new Date(Y,M,0).getDate())).padStart(2,'0')}`)
 return <span className="row"><select value={d} onChange={e=>set(y,m,+e.target.value)}>{Array.from({length:31},(_,i)=><option key={i} value={i+1}>{i+1}</option>)}</select>
 <select value={m} onChange={e=>set(y,+e.target.value,d)}>{MONTHS.map((n,i)=><option key={i} value={i+1}>{n}</option>)}</select>
 <select value={y} onChange={e=>set(+e.target.value,m,d)}>{[yy-1,yy,yy+1].map(v=><option key={v}>{v}</option>)}</select></span>}
export function toExcel(name,head,rows){const wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,XLSX.utils.aoa_to_sheet([head,...rows]),name.slice(0,31));XLSX.writeFile(wb,name+'.xlsx')}
export function toPdf(title,head,rows){const d=new jsPDF();d.setFontSize(14);d.text(title,14,16);d.setFontSize(9);d.text(`${t.reports.generatedAt}: ${formatDateTime(new Date())}`,14,23);autoTable(d,{head:[head],body:rows,startY:28,styles:{fontSize:9}});d.save(title+'.pdf')}
export function Crud({title,rows,fields,cols,onSave,onDelete,addLabel,canEdit=true,init={},prep=r=>r}){
 const [form,setForm]=useState(null),[err,setErr]=useState({}),[del,setDel]=useState(null),[q,setQ]=useState(''),[pg,setPg]=useState(0),[size,setSize]=useState(10),[sort,setSort]=useState(null)
 const val=(c,r)=>{const x=c.render(r);return typeof x==='object'?'':x}
 let shown=rows.filter(r=>JSON.stringify(Object.values(r)).toLowerCase().includes(q.toLowerCase()))
 if(sort)shown=[...shown].sort((a,b)=>String(val(cols[sort.i],a)).localeCompare(String(val(cols[sort.i],b)),undefined,{numeric:true})*sort.d)
 const pages=Math.max(1,Math.ceil(shown.length/size)),p=Math.min(pg,pages-1),view=shown.slice(p*size,p*size+size)
 const submit=()=>{const e={};fields.forEach(f=>{const v=form[f.key];
  if(f.req!==false&&(v===undefined||v===''))e[f.key]=t.validation.required
  else if(f.type==='number'&&v!==''&&v!==undefined)e[f.key]=isNaN(Number(v))?t.validation.invalidNumber:Number(v)<0?t.validation.positiveNumber:''
  else if(f.type==='tel'&&!/^\+?\d{9,12}$/.test(String(v||'').replace(/\s/g,'')))e[f.key]=t.validation.invalidPhone
  else if(f.validate){const m=f.validate(v,form);if(m)e[f.key]=m}
  if(!e[f.key])delete e[f.key]})
  setErr(e);if(Object.keys(e).length)return
  const out={...form};fields.forEach(f=>{if(f.type==='number')out[f.key]=Number(out[f.key]||0)});onSave(out);setForm(null)}
 return <div><div className="row bar"><h2>{title}</h2><div className="row"><input className="search" placeholder={t.placeholders.search} value={q} onChange={e=>{setQ(e.target.value);setPg(0)}}/>{canEdit&&<button className="btn blue" onClick={()=>{setForm({...init});setErr({})}}>{addLabel}</button>}</div></div>
 <div className="wrap"><table><thead><tr><th>{t.fields.number}</th>{cols.map((c,i)=><th key={c.label} className="sort" onClick={()=>setSort(sort&&sort.i===i?{i,d:-sort.d}:{i,d:1})}>{c.label}{sort&&sort.i===i?(sort.d>0?' ▲':' ▼'):''}</th>)}{canEdit&&<th>{t.fields.actions}</th>}</tr></thead>
 <tbody>{view.length?view.map((r,i)=><tr key={r.id}><td>{p*size+i+1}</td>{cols.map(c=><td key={c.label}>{c.render(r)}</td>)}{canEdit&&<td><div className="acts"><button className="btn sm" onClick={()=>{setForm(prep(r));setErr({})}}>{t.actions.edit}</button><button className="btn sm red" onClick={()=>setDel(r.id)}>{t.actions.delete}</button></div></td>}</tr>):<tr><td className="empty" colSpan={cols.length+2}><b>{t.app.noData}</b></td></tr>}</tbody></table></div>
 <div className="row pg"><span>{t.table.rowsPerPage}</span><select value={size} onChange={e=>{setSize(+e.target.value);setPg(0)}}>{[10,25,50].map(n=><option key={n}>{n}</option>)}</select>
 <span>{shown.length?`${p*size+1}–${Math.min(shown.length,p*size+size)}`:'0'} {t.table.of} {shown.length}</span>
 <button className="btn sm" disabled={p===0} onClick={()=>setPg(p-1)}>{t.actions.previous}</button><button className="btn sm" disabled={p>=pages-1} onClick={()=>setPg(p+1)}>{t.actions.next}</button></div>
 {form&&<Modal title={title} onClose={()=>setForm(null)}>{fields.map(f=><label key={f.key}>{f.label}
  {f.type==='select'?<Select value={form[f.key]} onChange={v=>setForm({...form,[f.key]:v,...Object.fromEntries((f.reset||[]).map(k=>[k,'']))})} options={typeof f.options==='function'?f.options(form):f.options}/>:<input value={form[f.key]??''} placeholder={f.ph} inputMode={f.type==='number'?'numeric':undefined} onChange={e=>setForm({...form,[f.key]:e.target.value})}/>}
  {err[f.key]&&<span className="err">{err[f.key]}</span>}</label>)}
  <div className="row end"><button className="btn" onClick={()=>setForm(null)}>{t.actions.cancel}</button><button className="btn blue" onClick={submit}>{t.actions.save}</button></div></Modal>}
 {del&&<Confirm onNo={()=>setDel(null)} onYes={()=>{onDelete(del);setDel(null)}}/>}</div>}
