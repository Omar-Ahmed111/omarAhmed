export default function MemberRelations({ member, members }) {
  const parents = members.filter(m => member.parentIds?.includes(m._id))
  const children = members.filter(m => m.parentIds?.includes(member._id))
  let siblings = []
  parents.forEach(parent => {
    siblings = siblings.concat(members.filter(m => m._id !== member._id && m.parentIds?.includes(parent._id)))
  })
  siblings = Array.from(new Set(siblings.map(x=>x._id))).map(id => members.find(m=>m._id===id))

  if (parents.length===0 && children.length===0 && siblings.length===0) return null

  return (
    <div style={{margin:"10px 0 5px 0",padding:"8px 0",borderTop:"1px dashed #ffd700",borderBottom:"1px dashed #ffd700",fontSize:15,color:"#8b0000"}}>
      {parents.length > 0 && (
        <div>👨‍👩‍👧‍👦 الأب/الأم: {parents.map(p=>p.name).join('، ')}</div>
      )}
      {siblings.length > 0 && (
        <div>🤝 الإخوة: {siblings.map(s=>s.name).join('، ')}</div>
      )}
      {children.length > 0 && (
        <div>👶 الأبناء: {children.map(c=>c.name).join('، ')}</div>
      )}
    </div>
  )
}