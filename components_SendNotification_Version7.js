import { useState } from "react"
import { getMembers } from "../utils/memberApi"

export default function SendNotification({ myName = "مسؤول العائلة" }) {
  const [members, setMembers] = useState([])
  const [selected, setSelected] = useState([])
  const [title, setTitle] = useState("")
  const [body, setBody] = useState("")
  const [meetingDate, setMeetingDate] = useState("")
  const [meetingTime, setMeetingTime] = useState("")
  const [sending, setSending] = useState(false)
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")
  const [selectAll, setSelectAll] = useState(false)

  useState(() => {
    getMembers().then(setMembers)
  }, [])

  const handleSelect = (id) => {
    setSelected(sel =>
      sel.includes(id) ? sel.filter(i => i !== id) : [...sel, id]
    )
  }

  const handleSelectAll = () => {
    if (selectAll) {
      setSelected([])
      setSelectAll(false)
    } else {
      setSelected(members.map(m => m._id))
      setSelectAll(true)
    }
  }

  const buildWhatsAppLink = (phone, text) =>
    `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(text)}`

  const getMessage = (personName = "") => {
    let msg = `✨ *${title.trim() || "بدون عنوان"}* ✨\n\n${body.trim()}`
    if (meetingDate || meetingTime) {
      msg += `\n\n⏰ *ميعاد المقابلة:*\n`
      if (meetingDate) msg += `📅 التاريخ: ${meetingDate}\n`
      if (meetingTime) msg += `🕐 الساعة: ${meetingTime}\n`
    }
    msg += `\n\n👤 *${personName}*\n🕑 أُرسلت بتاريخ: ${new Date().toLocaleString("ar-EG")}\n— بواسطة: *${myName}*\nعائلة العرب 👑`
    return msg
  }

  const handleSend = () => {
    setSuccess("")
    setError("")
    setSending(true)
    let ok = 0, fail = 0

    selected.forEach(id => {
      const m = members.find(mem => mem._id === id)
      if (!m || !m.phone) { fail++; return }
      window.open(buildWhatsAppLink(m.phone, getMessage(m.name)), "_blank")
      ok++
    })
    setTimeout(() => {
      setSending(false)
      if (ok > 0) setSuccess(`تم تجهيز ${ok} رسالة واتساب لإرسالها من رقمك للأشخاص المختارين.`)
      if (fail > 0) setError(`بعض الأشخاص ليس لديهم رقم جوال محفوظ.`)
    }, 1200)
  }

  const preview = (
    <div style={{
      border: "2px solid #ffd700", borderRadius: 16, background: "#fffbe6",
      padding: 16, margin: "18px auto", maxWidth: 420, boxShadow: "0 2px 16px #ffd70022"
    }}>
      <span style={{fontWeight:"bold",color:"#8b0000",fontSize:19}}>✨ {title || "عنوان الرسالة"} ✨</span>
      <div style={{margin:"11px 0 16px 0",whiteSpace:"pre-wrap",fontSize:17}}>{body || "محتوى الرسالة..."}</div>
      {(meetingDate||meetingTime) && (
        <div style={{fontSize:16,margin:"8px 0",color:"#206"}}>
          ⏰ <b>ميعاد المقابلة:</b><br/>
          {meetingDate && <>📅 التاريخ: {meetingDate}<br/></>}
          {meetingTime && <>🕐 الساعة: {meetingTime}<br/></>}
        </div>
      )}
      <div style={{fontSize:15, color:"#206",margin:"8px 0 0 0"}}>
        👤 اسم العضو<br/>
        🕑 أُرسلت بتاريخ: {new Date().toLocaleString("ar-EG")}<br/>
        — بواسطة: {myName}<br/>
        عائلة العرب 👑
      </div>
    </div>
  )

  return (
    <div style={{margin:"auto",maxWidth:500,background:"#fff9",padding:22,borderRadius:22,boxShadow:"0 2px 12px #ffd70033"}}>
      <h3 style={{textAlign:"center",color:"#8b0000",fontSize:26,marginBottom:10}}>🔔 إرسال رسالة واتساب للأعضاء</h3>
      <div style={{margin:"13px 0"}}>
        <b>اختر الأشخاص:</b>
        <button onClick={handleSelectAll} style={{
          marginRight:10,background:selectAll?"#ffd700":"#eee",color:"#8b0000",border:"none",borderRadius:9,padding:"4px 13px",fontWeight:"bold",cursor:"pointer",fontSize:15
        }}>{selectAll?"إلغاء الكل":"تحديد الجميع"}</button>
        <div style={{display:"flex",flexWrap:"wrap",gap:9,maxHeight:110,overflowY:"auto",marginTop:7}}>
          {members.map(m=>(
            <label key={m._id} style={{
              padding:"7px 11px",borderRadius:12,background:selected.includes(m._id)?"#ffd700":"#fff",
              border:"1px solid #ffd700",cursor:"pointer",color:selected.includes(m._id)?"#8b0000":"#444",fontWeight:"bold"
            }}>
              <input type="checkbox" checked={selected.includes(m._id)} onChange={()=>handleSelect(m._id)} style={{marginRight:4}}/>
              {m.name} {m.phone && <span style={{fontSize:13,marginRight:6}}>📱</span>}
            </label>
          ))}
        </div>
      </div>
      <div>
        <b>عنوان الرسالة:</b>
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="مثال: دعوة مقابلة عائلية" style={{width:"100%",padding:9,borderRadius:10,border:"1px solid #ffd700",margin:"7px 0",fontSize:17}} />
      </div>
      <div>
        <b>محتوى الرسالة:</b>
        <textarea value={body} onChange={e=>setBody(e.target.value)} placeholder="اكتب تفاصيل الدعوة أو المناسبة أو الرسالة..." rows={4} style={{width:"100%",padding:9,borderRadius:10,border:"1px solid #ffd700",margin:"7px 0",fontSize:17}} />
      </div>
      <div>
        <b>ميعاد المقابلة:</b>
        <input type="date" value={meetingDate} onChange={e=>setMeetingDate(e.target.value)} style={{margin:"0 7px",border:"1px solid #ffd700",borderRadius:7,padding:7}} />
        <input type="time" value={meetingTime} onChange={e=>setMeetingTime(e.target.value)} style={{border:"1px solid #ffd700",borderRadius:7,padding:7}} />
      </div>
      {preview}
      <button disabled={sending || !title || !body || selected.length===0}
        style={{margin:"16px auto 0 auto",display:"block",background:"#ffd700",color:"#8b0000",border:"none",borderRadius:17,padding:"13px 48px",fontWeight:"bold",fontSize:19,cursor:"pointer",boxShadow:"0 2px 8px #0001"}}
        onClick={handleSend}>
        {sending?"...يتم تجهيز الرسائل":"إرسال الرسالة"}
      </button>
      {success && <div style={{color:"#1a8a00",fontWeight:"bold",marginTop:13,position:"relative"}}>{success}
        <span onClick={()=>setSuccess("")} style={{position:"absolute",top:0,left:7,cursor:"pointer",color:"#444",fontWeight:"bold"}}>❌</span>
      </div>}
      {error && <div style={{color:"#a00",fontWeight:"bold",marginTop:9,position:"relative"}}>{error}
        <span onClick={()=>setError("")} style={{position:"absolute",top:0,left:7,cursor:"pointer",color:"#444",fontWeight:"bold"}}>❌</span>
      </div>}
      <div style={{fontSize:13,color:"#888",marginTop:10,lineHeight:1.7}}>
        * كل رسالة ستفتح شات واتساب مع الشخص المختار.<br/>
        * أنت المرسل من رقمك أنت.<br/>
        * الرسالة تصلهم بشكل شخصي ومنسق.<br/>
        * يمكنك تعديل شكل الرسالة كما تحب.<br/>
        * لإخفاء الإشعار اضغط <span style={{color:"#a00"}}>❌</span>.
      </div>
    </div>
  )
}