import {createContext,useContext,useEffect,useState} from 'react'
import {t,MONTHS} from './uz'
const KEY='markaz-db-v1',UKEY='markaz-user-v1'
export const uid=()=>Math.random().toString(36).slice(2,9)
export const ym=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}`
export const iso=(d=new Date())=>`${ym(d)}-${String(d.getDate()).padStart(2,'0')}`
export const monthLabel=m=>{const [y,n]=m.split('-');return `${MONTHS[n-1]} ${y}`}
export const monthOptions=()=>Array.from({length:12},(_,i)=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()-i);return ym(d)})
// DEMO kirish ma’lumotlari. Haqiqiy foydalanishda serverga o‘tkazing.
export const ADMIN_LOGIN='Turkiston'
const ADMIN={login:ADMIN_LOGIN,password:'Turkistonlc808',role:'admin',name:'Administrator'}
const seed=()=>({center:'O‘quv markazi',
 subjects:[{id:'s1',name:'Matematika',price:300000},{id:'s2',name:'Ingliz tili',price:350000}],
 teachers:[{id:'t1',name:'Aziz Karimov',phone:'+998901234567',subjectId:'s1'},{id:'t2',name:'Dilnoza Yusupova',phone:'+998931112233',subjectId:'s2'}],
 groups:[{id:'g1',name:'Matematika-1',subjectId:'s1',teacherId:'t1',schedule:'Du-Chor-Ju 16:00'},{id:'g2',name:'Ingliz tili-A',subjectId:'s2',teacherId:'t2',schedule:'Se-Pa-Sh 14:00'}],
 discounts:[{id:'d1',name:'Aka-uka chegirmasi',percent:10},{id:'d2',name:'A’lochi o‘quvchi',percent:20}],
 students:[{id:'o1',name:'Jasur Abdullayev',phone:'+998901112233',groupId:'g1',discountId:''},{id:'o2',name:'Madina Rahimova',phone:'+998944445566',groupId:'g1',discountId:'d1'},{id:'o3',name:'Sardor Tursunov',phone:'+998977778899',groupId:'g2',discountId:'d2'}],
 payments:[{id:'p1',studentId:'o1',month:ym(),amount:300000,date:iso()},{id:'p2',studentId:'o2',month:ym(),amount:100000,date:iso()}],attendance:{}})
export const monthsFrom=(a,b=ym())=>{const r=[];let [y,m]=a.split('-').map(Number);const [ey,em]=b.split('-').map(Number);while(y<ey||(y===ey&&m<=em)){r.push(`${y}-${String(m).padStart(2,'0')}`);if(++m>12){m=1;y++}}return r}
export const shiftMonth=n=>{const d=new Date();d.setDate(1);d.setMonth(d.getMonth()+n);return ym(d)}
const calc=(db,s,month)=>{
 const g=db.groups.find(x=>x.id===s.groupId),sub=db.subjects.find(x=>x.id===g?.subjectId),dc=db.discounts.find(x=>x.id===s.discountId)
 const price=sub?.price||0,pct=dc?.percent||0,due=Math.round(price*(1-pct/100))
 const paid=db.payments.filter(p=>p.studentId===s.id&&p.month===month).reduce((a,p)=>a+p.amount,0)
 return {s,g,pct,due,paid,disc:price-due,debt:Math.max(0,due-paid),status:due>0&&paid>=due?'paid':paid>0?'partial':'unpaid'}}
export const debtRows=(db,month)=>db.students.map(s=>calc(db,s,month))
// O‘quvchining qo‘shilgan oyidan hozirgi oygacha bo‘lgan barcha qarzlari
export function totalDebts(db,s){const list=monthsFrom(s.joined||ym()).map(m=>({m,...calc(db,s,m)})).filter(x=>x.debt>0);return {list,total:list.reduce((a,x)=>a+x.debt,0)}}
const Ctx=createContext()
export const useDB=()=>useContext(Ctx)
const read=(k,f)=>{try{return JSON.parse(localStorage.getItem(k))||f}catch{return f}}
export function Provider({children}){
 const [db,setDb]=useState(()=>read(KEY,seed())),[user,setUser]=useState(()=>read(UKEY,null)),[toast,setToast]=useState('')
 useEffect(()=>{try{localStorage.setItem(KEY,JSON.stringify(db))}catch{}},[db])
 const notify=m=>{setToast(m);setTimeout(()=>setToast(''),2200)}
 const save=(k,row)=>{setDb(d=>({...d,[k]:d[k].some(x=>x.id===row.id)?d[k].map(x=>x.id===row.id?row:x):[...d[k],{...row,id:uid()}]}));notify(t.messages.saved)}
 const remove=(k,id)=>{setDb(d=>({...d,[k]:d[k].filter(x=>x.id!==id)}));notify(t.messages.deleted)}
 const update=(fn,msg)=>{setDb(fn);msg&&notify(msg)}
 const login=(l,p)=>{const n=l.trim().toLowerCase();let u=null
  if(n===ADMIN.login.toLowerCase()&&p===ADMIN.password){const {password,...a}=ADMIN;u=a}
  else{const tc=db.teachers.find(x=>x.login&&x.login.toLowerCase()===n&&x.password===p);if(tc)u={role:'teacher',teacherId:tc.id,name:tc.name,login:tc.login}}
  if(!u)return false;localStorage.setItem(UKEY,JSON.stringify(u));setUser(u);return true}
 const logout=()=>{localStorage.removeItem(UKEY);setUser(null)}
 const reset=()=>{setDb(seed());notify(t.messages.updated)}
 const isT=user?.role==='teacher'
 const groups=isT?db.groups.filter(g=>g.teacherId===user.teacherId):db.groups
 const students=isT?db.students.filter(s=>groups.some(g=>g.id===s.groupId)):db.students
 return <Ctx.Provider value={{db,user,save,remove,update,login,logout,reset,groups,students}}>{children}{toast&&<div className="toast">{toast}</div>}</Ctx.Provider>}
