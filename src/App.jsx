import {Routes,Route,NavLink,Navigate} from 'react-router-dom'
import {t} from './uz'
import {useDB} from './store'
import * as P from './pages'
const R=[['/',t.nav.dashboard,P.Dashboard,1],['/oquvchilar',t.nav.students,P.Students,1],['/ustozlar',t.nav.teachers,P.Teachers],['/fanlar',t.nav.subjects,P.Subjects],['/guruhlar',t.nav.groups,P.Groups,1],['/davomat',t.nav.attendance,P.Attendance,1],['/tolovlar',t.nav.payments,P.Payments],['/qarzdorliklar',t.nav.debts,P.Debts],['/chegirmalar',t.nav.discounts,P.Discounts],['/hisobotlar',t.nav.reports,P.Reports],['/xarajatlar','Xarajatlar',P.Expenses],['/oyliklar','Ustoz oyliklari',P.Salaries],['/tarix','Amallar tarixi',P.AuditLog],['/profil',t.auth.changePassword,P.Profile,1],['/sozlamalar',t.nav.settings,P.Settings]]
export default function App(){
 const {db,user,logout}=useDB()
 if(!user)return <P.Login/>
 const list=R.filter(r=>user.role==='admin'||r[3])
 return <div className="app"><nav className="side"><h1>{db.center}</h1><small>{user.role==='admin'?t.nav.adminPanel:t.nav.teacherPanel} · {user.name}</small>
 {list.map(([p,l])=><NavLink key={p} to={p} end>{l}</NavLink>)}<a href="#" onClick={e=>{e.preventDefault();logout()}} style={{marginTop:'auto'}}>{t.nav.logout}</a></nav>
 <main className="main"><Routes>{list.map(([p,,C])=><Route key={p} path={p} element={<C/>}/>)}<Route path="*" element={<Navigate to="/"/>}/></Routes></main></div>}
