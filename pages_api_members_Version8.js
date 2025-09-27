import dbConnect from '../../utils/dbConnect'
const FamilyMember = require('../../models/FamilyMember')

export default async function handler(req, res) {
  await dbConnect()

  if (req.method === 'POST') {
    try {
      // تحقق من الاسم أو رقم الهاتف المتكرر
      const exists = await FamilyMember.findOne({ 
        $or: [
          { name: req.body.name },
          { phone: req.body.phone }
        ]
      })
      if (exists) {
        return res.status(409).json({ error: "الاسم أو رقم الجوال موجود بالفعل!" })
      }
      const member = await FamilyMember.create(req.body)
      res.status(201).json(member)
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  } else if (req.method === 'GET') {
    try {
      const members = await FamilyMember.find({})
      res.status(200).json(members)
    } catch (err) {
      res.status(500).json({ error: err.message })
    }
  } else if (req.method === 'PUT') {
    const { id, ...updateData } = req.body
    if (!id) return res.status(400).json({ error: "يجب ارسال id" })
    try {
      // تحقق من التكرار عند التعديل
      const exists = await FamilyMember.findOne({ 
        $and: [
          { _id: { $ne: id } },
          { $or: [
            { name: updateData.name },
            { phone: updateData.phone }
          ]}
        ]
      })
      if (exists) {
        return res.status(409).json({ error: "الاسم أو رقم الجوال موجود بالفعل!" })
      }
      const updated = await FamilyMember.findByIdAndUpdate(id, updateData, { new: true })
      res.status(200).json(updated)
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  } else if (req.method === 'DELETE') {
    const { id } = req.body
    if (!id) return res.status(400).json({ error: "يجب ارسال id" })
    try {
      await FamilyMember.findByIdAndDelete(id)
      res.status(200).json({ success: true })
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  } else {
    res.status(405).json({ error: "Method not allowed" })
  }
}