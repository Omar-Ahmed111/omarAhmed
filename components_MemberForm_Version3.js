import { useState } from "react"

export default function MemberForm({ members, onSubmit, initialData = {} }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    ...initialData
  })
  const [error, setError] = useState("")
  const [showError, setShowError] = useState(false)

  // التحقق من التكرار
  const checkDuplicate = () => {
    // استثني التحقق عن الشخص الحالي لو كان تعديل
    const sameName = members.find(
      m => m.name.trim() === form.name.trim() && (!form.id || m._id !== form.id)
    )
    const samePhone = members.find(
      m => m.phone.trim() === form.phone.trim() && (!!form.phone) && (!form.id || m._id !== form.id)
    )
    if (sameName) {
      setError("⚠️ يوجد شخص بنفس الاسم بالفعل!")
      setShowError(true)
      return true
    }
    if (samePhone) {
      setError("⚠️ يوجد شخص بنفس رقم الجوال بالفعل!")
      setShowError(true)
      return true
    }
    setError("")
    setShowError(false)
    return false
  }

  const handleChange = e => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    if (showError) checkDuplicate()
  }

  const handleSubmit = e => {
    e.preventDefault()
    if (checkDuplicate()) return
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>الاسم:</label>
      <input name="name" value={form.name} onChange={handleChange} required />
      <label>رقم الجوال:</label>
      <input name="phone" value={form.phone} onChange={handleChange} required />
      {/* ... باقي الحقول ... */}
      <button type="submit">حفظ</button>
      {showError && (
        <div style={{background:"#ffe7e7",color:"#a00",padding:10,borderRadius:9,margin:"14px 0",position:"relative"}}>
          {error}
          <span onClick={()=>setShowError(false)} style={{position:"absolute",top:5,right:12,cursor:"pointer",color:"#444",fontWeight:"bold"}}>❌</span>
        </div>
      )}
    </form>
  )
}