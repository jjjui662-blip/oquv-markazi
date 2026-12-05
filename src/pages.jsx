import {useState} from 'react'
import {BarChart,Bar,XAxis,YAxis,Tooltip,Legend,PieChart,Pie,Cell,ResponsiveContainer,CartesianGrid} from 'recharts'
import {t,formatMoney,formatDate,formatPhone,formatPercent,formatNumber,attendanceLabel,paymentStatusLabel,exportLabels} from './uz'
import {useDB,debtRows,monthOptions,monthLabel,ym,iso,ADMIN_LOGIN,totalDebts,shiftMonth} from './store'
import {Crud,Confirm,DateField,Select,toExcel,toPdf} from './ui'
const nm=(l,id)=>l.find(x=>x.id===id)?.name||'—'
const opt=l=>l.map(x=>({value:x.id,label:x.name}))
const c=(label,render)=>({label,render})
const mOpts=()=>monthOptions().map(m=>({value:m,label:monthLabel(m)}))

export function Login(){
 const {login}=useDB(),[l,setL]=useState(''),[p,setP]=useState(''),[e,setE]=useState('')
 const go=ev=>{ev.preventDefault();if(!l||!p)return setE(t.validation.required);login(l,p)||setE(t.auth.loginFailed)}
 return <div className="login"><form className="md" onSubmit={go} noValidate><h2>{t.auth.loginTitle}</h2>
 <label>{t.auth.username}<input value={l} autoComplete="username" onChange={e=>setL(e.target.value)}/></label>
 <label>{t.auth.password}<input type="password" value={p} autoComplete="current-password" onChange={e=>setP(e.target.value)}/></label>
 {e&&<p className="err">{e}</p>}<button className="btn blue" style={{width:'100%'}}>{t.auth.login}</button></form></div>}

export function Dashboard(){
 const {db,user,students,groups}=useDB(),admin=user.role==='admin',rows=debtRows(db,ym())
 const data=monthOptions().slice(0,6).reverse().map(m=>({name:monthLabel(m),amount:db.payments.filter(p=>p.month===m).reduce((a,p)=>a+p.amount,0)}))
 const st=['paid','partial','unpaid'].map(k=>({name:paymentStatusLabel[k],value:rows.filter(r=>r.status===k).length}))
 const cards=[[t.nav.students,students.length],[t.nav.groups,groups.length]]
 if(admin)cards.push([t.nav.teachers,db.teachers.length],[t.reports.income,formatMoney(data[5].amount)],[t.reports.totalDebt,formatMoney(rows.reduce((a,r)=>a+r.debt,0))])
 return <div><h2>{t.nav.dashboard}</h2><div className="cards">{cards.map(([k,v])=><div className="card" key={k}>{k}<b>{typeof v==='number'?formatNumber(v):v}</b></div>)}</div>
 {admin&&<div className="cards" style={{gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))'}}>
 <div className="card"><h4>{t.charts.monthlyIncome}</h4><ResponsiveContainer width="100%" height={260}><BarChart data={data}><CartesianGrid strokeDasharray="3 3"/><XAxis dataKey="name" fontSize={11}/><YAxis tickFormatter={v=>`${formatNumber(v/1000)} ming`} fontSize={11}/><Tooltip formatter={v=>formatMoney(v)}/><Legend/><Bar dataKey="amount" name={t.charts.tooltipAmount} fill="#2563eb"/></BarChart></ResponsiveContainer></div>
 <div className="card"><h4>{t.charts.paymentsByStatus}</h4><ResponsiveContainer width="100%" height={260}><PieChart><Pie data={st} dataKey="value" nameKey="name" label>{st.map((_,i)=><Cell key={i} fill={['#16a34a','#f59e0b','#dc2626'][i]}/>)}</Pie><Tooltip formatter={v=>`${v} ta`}/><Legend/></PieChart></ResponsiveContainer></div></div>}</div>}

export function Students(){
 const {db,user,students,save,remove}=useDB()
 return <Crud title={t.nav.students} rows={students} canEdit={user.role==='admin'} addLabel={t.actions.addStudent} init={{joined:ym()}} prep={r=>({...r,joined:r.joined||ym()})} onSave={r=>save('students',r)} onDelete={id=>remove('students',id)}
 fields={[{key:'name',label:t.fields.fullName,ph:t.placeholders.enterName},{key:'phone',label:t.fields.phone,type:'tel',ph:t.placeholders.enterPhone},{key:'groupId',label:t.fields.group,type:'select',options:opt(db.groups)},{key:'joined',label:'Qo‘shilgan oy',type:'select',options:Array.from({length:8},(_,i)=>shiftMonth(i-6)).map(m=>({value:m,label:monthLabel(m)}))},{key:'discountId',label:t.nav.discounts,type:'select',req:false,options:opt(db.discounts)}]}
 cols={[c(t.fields.fullName,r=>r.name),c(t.fields.phone,r=>formatPhone(r.phone)),c(t.fields.group,r=>nm(db.groups,r.groupId)),c(t.nav.discounts,r=>{const d=db.discounts.find(x=>x.id===r.discountId);return d?formatPercent(d.percent):'—'})]}/>}
export function Teachers(){
 const {db,save,remove}=useDB()
 const dup=(v,row)=>{const n=v.trim().toLowerCase();return n===ADMIN_LOGIN.toLowerCase()||db.teachers.some(x=>x.id!==row.id&&x.login&&x.login.toLowerCase()===n)?t.validation.duplicate:''}
 return <Crud title={t.nav.teachers} rows={db.teachers} addLabel={t.actions.addTeacher} onSave={r=>save('teachers',{...r,login:r.login.trim()})} onDelete={id=>remove('teachers',id)}
 fields={[{key:'name',label:t.fields.fullName,ph:t.placeholders.enterName},{key:'phone',label:t.fields.phone,type:'tel',ph:t.placeholders.enterPhone},{key:'subjectId',label:t.fields.subject,type:'select',options:opt(db.subjects)},{key:'login',label:t.auth.username,validate:dup},{key:'password',label:t.auth.password,validate:v=>v.length<6?t.validation.minLength(6):''}]}
 cols={[c(t.fields.fullName,r=>r.name),c(t.fields.phone,r=>formatPhone(r.phone)),c(t.fields.subject,r=>nm(db.subjects,r.subjectId)),c(t.auth.username,r=>r.login||'—')]}/>}
export function Subjects(){
 const {db,save,remove}=useDB()
 return <Crud title={t.nav.subjects} rows={db.subjects} addLabel={t.actions.addSubject} onSave={r=>save('subjects',r)} onDelete={id=>remove('subjects',id)}
 fields={[{key:'name',label:t.fields.subject},{key:'price',label:t.fields.price,type:'number',ph:t.placeholders.enterAmount}]}
 cols={[c(t.fields.subject,r=>r.name),c(t.fields.price,r=>formatMoney(r.price))]}/>}
export function Groups(){
 const {db,user,groups,save,remove}=useDB()
 return <Crud title={t.nav.groups} rows={groups} canEdit={user.role==='admin'} addLabel={t.actions.addGroup} onSave={r=>save('groups',r)} onDelete={id=>remove('groups',id)}
 fields={[{key:'name',label:t.fields.group},{key:'subjectId',label:t.fields.subject,type:'select',options:opt(db.subjects)},{key:'teacherId',label:t.fields.teacher,type:'select',options:opt(db.teachers)},{key:'schedule',label:t.fields.schedule}]}
 cols={[c(t.fields.group,r=>r.name),c(t.fields.subject,r=>nm(db.subjects,r.subjectId)),c(t.fields.teacher,r=>nm(db.teachers,r.teacherId)),c(t.fields.schedule,r=>r.schedule),c(t.nav.students,r=>db.students.filter(s=>s.groupId===r.id).length)]}/>}
export function Discounts(){
 const {db,save,remove}=useDB()
 return <Crud title={t.nav.discounts} rows={db.discounts} addLabel={t.actions.addDiscount} onSave={r=>save('discounts',r)} onDelete={id=>remove('discounts',id)}
 fields={[{key:'name',label:t.fields.note},{key:'percent',label:t.fields.discountPercent,type:'number'}]}
 cols={[c(t.fields.note,r=>r.name),c(t.fields.discountPercent,r=>formatPercent(r.percent))]}/>}
export function Payments(){
 const {db,save,remove}=useDB()
 const rows=[...db.payments].sort((a,b)=>b.date.localeCompare(a.date))
 const gOf=r=>r.groupId||db.students.find(s=>s.id===r.studentId)?.groupId
 const sOpts=f=>opt(db.students.filter(s=>s.groupId===f.groupId))
 // Oxirgi 12 oy, joriy oy va keyingi 2 oy (qarzli oylar belgilanadi)
 const mOptsFor=f=>{const s=db.students.find(x=>x.id===f.studentId);if(!s)return []
  const d=totalDebts(db,s).list,ms=[...new Set([...monthOptions(),shiftMonth(1),shiftMonth(2),...d.map(x=>x.m),f.month].filter(Boolean))].sort().reverse()
  return ms.map(m=>{const x=d.find(y=>y.m===m);return {value:m,label:monthLabel(m)+(x?` — qarz: ${formatMoney(x.debt)}`:'')}})}
 return <Crud title={t.nav.payments} rows={rows} prep={r=>({...r,groupId:gOf(r)})} addLabel={t.actions.addPayment} onSave={r=>save('payments',{...r,date:r.date||iso()})} onDelete={id=>remove('payments',id)}
 fields={[{key:'groupId',label:t.fields.group,type:'select',options:opt(db.groups),reset:['studentId','month']},{key:'studentId',label:t.fields.fullName,type:'select',options:sOpts,reset:['month']},{key:'month',label:t.fields.month,type:'select',options:mOptsFor},{key:'amount',label:t.fields.amount,type:'number',ph:t.placeholders.enterAmount}]}
 cols={[c(t.fields.fullName,r=>nm(db.students,r.studentId)),c(t.fields.group,r=>nm(db.groups,gOf(r))),c(t.fields.month,r=>monthLabel(r.month)),c(t.fields.amount,r=>formatMoney(r.amount)),c(t.fields.date,r=>formatDate(r.date))]}/>}

export function Attendance(){
 const {db,groups,students,update}=useDB()
 const [gid,setG]=useState(groups[0]?.id||''),[date,setD]=useState(iso()),[tab,setTab]=useState('mark'),[sid,setS]=useState('')
 const key=`${gid}|${date}`,list=students.filter(s=>s.groupId===gid),cur=db.attendance[key]||{}
 const mark=(id,st)=>update(d=>({...d,attendance:{...d.attendance,[key]:{...(d.attendance[key]||{}),[id]:st}}}),t.messages.attendanceSaved)
 const hist=sid?Object.entries(db.attendance).filter(([k,v])=>k.startsWith(gid+'|')&&v[sid]).map(([k,v])=>({date:k.split('|')[1],st:v[sid]})).sort((a,b)=>b.date.localeCompare(a.date)):[]
 const cls={present:'paid',absent:'unpaid',excused:'partial'}
 return <div><h2>{t.nav.attendance}</h2>
 <div className="row" style={{margin:'12px 0'}}>{[['mark',t.attendance.markAttendance],['hist','O‘quvchi davomati']].map(([k,l])=><button key={k} className={'btn'+(tab===k?' on':'')} onClick={()=>setTab(k)}>{l}</button>)}</div>
 <div className="row bar"><div style={{minWidth:200}}><Select noEmpty value={gid} onChange={v=>{setG(v);setS('')}} options={opt(groups)}/></div>
 {tab==='mark'?<DateField value={date} onChange={setD}/>:<div style={{minWidth:220}}><Select value={sid} onChange={setS} options={opt(list)} ph="O‘quvchini tanlang"/></div>}</div>
 {tab==='mark'?<div className="wrap"><table><thead><tr><th>{t.fields.number}</th><th>{t.fields.fullName}</th><th>{t.attendance.markAttendance}</th></tr></thead>
 <tbody>{list.length?list.map((s,i)=><tr key={s.id}><td>{i+1}</td><td>{s.name}</td><td className="row">{['present','absent','excused'].map(k=><button key={k} className={'btn'+(cur[s.id]===k?' on':'')} onClick={()=>mark(s.id,k)}>{attendanceLabel[k]}</button>)}</td></tr>):<tr><td colSpan={3}>{t.app.noData}</td></tr>}</tbody></table></div>
 :<div><div className="cards">{['present','absent','excused'].map(k=><div className="card" key={k}>{attendanceLabel[k]}<b>{hist.filter(h=>h.st===k).length}</b></div>)}</div>
 <div className="wrap"><table><thead><tr><th>{t.fields.number}</th><th>{t.fields.date}</th><th>{t.fields.status}</th></tr></thead>
 <tbody>{hist.length?hist.map((h,i)=><tr key={h.date}><td>{i+1}</td><td>{formatDate(h.date)}</td><td><span className={'b '+cls[h.st]}>{attendanceLabel[h.st]}</span></td></tr>):<tr><td colSpan={3}>{sid?t.app.noData:'O‘quvchini tanlang'}</td></tr>}</tbody></table></div></div>}</div>}

function Finance({onlyDebt}){
 const {db}=useDB(),[m,setM]=useState(ym())
 let rows=debtRows(db,m);if(onlyDebt)rows=rows.filter(r=>r.debt>0)
 const sum=k=>rows.reduce((a,r)=>a+r[k],0),title=`${onlyDebt?t.reports.debts:t.reports.financial} — ${monthLabel(m)}`
 const head=[t.fields.number,t.fields.fullName,t.fields.group,t.fields.discountPercent,t.fields.amount,t.fields.paidAmount,t.fields.debtAmount,t.fields.status]
 const body=rows.map((r,i)=>[i+1,r.s.name,r.g?.name||'—',formatPercent(r.pct),formatMoney(r.due),formatMoney(r.paid),formatMoney(r.debt),paymentStatusLabel[r.status]])
 const full=[...body,['',t.app.total,'','',formatMoney(sum('due')),formatMoney(sum('paid')),formatMoney(sum('debt')),'']]
 const sheet=onlyDebt?exportLabels.sheetNames.debts:exportLabels.sheetNames.financial
 return <div><div className="row bar"><h2>{onlyDebt?t.nav.debts:t.nav.reports}</h2><div className="row"><div style={{minWidth:170}}><Select noEmpty value={m} onChange={setM} options={mOpts()}/></div>
 <button className="btn" onClick={()=>toExcel(sheet,head,full)}>{t.actions.exportExcel}</button><button className="btn" onClick={()=>toPdf(title,head,full)}>{t.actions.exportPdf}</button></div></div>
 <div className="cards">{[[t.reports.totalPaid,sum('paid')],[t.reports.totalDebt,sum('debt')],[t.reports.totalDiscount,sum('disc')]].map(([k,v])=><div className="card" key={k}>{k}<b>{formatMoney(v)}</b></div>)}</div>
 <div className="wrap"><table><thead><tr>{head.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{body.length?body.map((r,i)=><tr key={i}>{r.map((v,j)=><td key={j}>{j===7?<span className={'b '+rows[i].status}>{v}</span>:v}</td>)}</tr>):<tr><td colSpan={8}>{t.app.noData}</td></tr>}</tbody></table></div></div>}
export function Debts(){
 const {db}=useDB(),[gid,setG]=useState('')
 const rows=db.students.filter(s=>!gid||s.groupId===gid).map(s=>({s,...totalDebts(db,s)})).filter(r=>r.total>0)
 const head=[t.fields.number,t.fields.fullName,t.fields.group,t.reports.totalDebt,'Qarz oylari']
 const txt=r=>r.list.map(x=>`${monthLabel(x.m)}: ${formatMoney(x.debt)}`).join('; ')
 const sum=rows.reduce((a,r)=>a+r.total,0)
 const full=[...rows.map((r,i)=>[i+1,r.s.name,nm(db.groups,r.s.groupId),formatMoney(r.total),txt(r)]),['',t.app.total,'',formatMoney(sum),'']]
 const title=`${t.reports.debts}${gid?' — '+nm(db.groups,gid):''}`
 return <div><div className="row bar"><h2>{t.nav.debts}</h2><div className="row"><div style={{minWidth:200}}><Select value={gid} onChange={setG} options={opt(db.groups)} ph="Barcha guruhlar"/></div>
 <button className="btn" onClick={()=>toExcel(exportLabels.sheetNames.debts,head,full)}>{t.actions.exportExcel}</button><button className="btn" onClick={()=>toPdf(title,head,full)}>{t.actions.exportPdf}</button></div></div>
 <div className="cards"><div className="card">{t.reports.totalDebt}<b>{formatMoney(sum)}</b></div><div className="card">Qarzdor o‘quvchilar<b>{rows.length}</b></div></div>
 <div className="wrap"><table><thead><tr>{head.map(h=><th key={h}>{h}</th>)}</tr></thead>
 <tbody>{rows.length?rows.map((r,i)=><tr key={r.s.id}><td>{i+1}</td><td>{r.s.name}</td><td>{nm(db.groups,r.s.groupId)}</td><td><b>{formatMoney(r.total)}</b></td><td>{r.list.map(x=><div key={x.m}>{monthLabel(x.m)}: {formatMoney(x.debt)}</div>)}</td></tr>):<tr><td colSpan={5}>{t.app.noData}</td></tr>}</tbody></table></div></div>}

export const Reports=()=><Finance/>

export function Settings(){
 const {db,update,reset}=useDB(),[n,setN]=useState(db.center),[ask,setAsk]=useState(false),[e,setE]=useState('')
 return <div><h2>{t.nav.settings}</h2><div className="card" style={{maxWidth:460}}>
 <label>O‘quv markazi nomi<input value={n} onChange={ev=>setN(ev.target.value)}/>{e&&<span className="err">{e}</span>}</label>
 <div className="row"><button className="btn blue" onClick={()=>n.trim()?(setE(''),update(d=>({...d,center:n.trim()}),t.messages.saved)):setE(t.validation.required)}>{t.actions.save}</button>
 <button className="btn red" onClick={()=>setAsk(true)}>Ma’lumotlarni dastlabki holatga qaytarish</button></div>
 <p><small>Ma’lumotlar faqat shu brauzerda saqlanadi.</small></p></div>
 {ask&&<Confirm onNo={()=>setAsk(false)} onYes={()=>{reset();setAsk(false)}}/>}</div>}
