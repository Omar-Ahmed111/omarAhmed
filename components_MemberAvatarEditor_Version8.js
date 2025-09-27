import { useRef, useState } from 'react'

export default function MemberAvatarEditor({ avatarUrl, onChange }) {
  const fileInput = useRef()
  const [preview, setPreview] = useState(avatarUrl || null)

  const handleFileChange = e => {
    const file = e.target.files[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = ev => {
        setPreview(ev.target.result)
        onChange && onChange(file, ev.target.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemove = () => {
    setPreview(null)
    onChange && onChange(null, null)
  }

  return (
    <div className="avatar-editor">
      <div className="avatar-preview" onClick={() => fileInput.current.click()}>
        {preview ? (
          <img src={preview} alt="Avatar" />
        ) : (
          <span className="placeholder">إضافة صورة</span>
        )}
      </div>
      <input
        ref={fileInput}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />
      {preview && (
        <button className="remove-btn" onClick={handleRemove}>
          حذف الصورة
        </button>
      )}

      <style jsx>{`
        .avatar-editor {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }
        .avatar-preview {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          border: 3px solid #ffd700;
          background: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          overflow: hidden;
          box-shadow: 0 2px 10px #0002;
        }
        .avatar-preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .placeholder {
          color: #8b0000;
          font-weight: bold;
        }
        .remove-btn {
          padding: 6px 20px;
          background: #8b0000;
          color: #fff;
          border: none;
          border-radius: 16px;
          font-size: 1rem;
          cursor: pointer;
        }
        .remove-btn:hover {
          background: #ffd700;
          color: #8b0000;
        }
      `}</style>
    </div>
  )
}