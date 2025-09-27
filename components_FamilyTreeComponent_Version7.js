import React from 'react'
import FamilyTree from 'react-family-tree'

const WIDTH = 180
const HEIGHT = 120

export default function FamilyTreeComponent({ nodes, rootId }) {
  return (
    <div
      style={{
        width: '100%',
        minHeight: '80vh',
        overflow: 'auto',
        background: 'linear-gradient(135deg, #ffd70022, #fff)',
        padding: 20,
        borderRadius: 30,
      }}
    >
      <FamilyTree
        nodes={nodes}
        rootId={rootId}
        width={WIDTH}
        height={HEIGHT}
        renderNode={node => (
          <div
            style={{
              width: WIDTH,
              height: HEIGHT,
              background: '#fff',
              border: '2px solid #ffd700',
              borderRadius: 16,
              boxShadow: '0 2px 10px #0001',
              textAlign: 'center',
              padding: 10,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src={node.avatar || '/images/default-avatar.png'}
              alt={node.name}
              style={{ width: 54, height: 54, borderRadius: '50%', marginBottom: 7 }}
            />
            <b>{node.name}</b>
            <div style={{ fontSize: 13, color: '#8b0000' }}>{node.relation || ''}</div>
          </div>
        )}
      />
    </div>
  )
}