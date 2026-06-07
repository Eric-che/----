const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event = {}) => {
  const wxContext = cloud.getWXContext()
  const role = event.role === 'organizer' ? 'organizer' : 'participant'
  const tag = role === 'organizer' ? '摄影社管理员' : '摄影社成员'
  const existing = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  if (!existing.data.length) throw new Error('请先登录')

  await db.collection('users').doc(existing.data[0]._id).update({
    data: { role, tag, updatedAt: db.serverDate() }
  })
  return { id: existing.data[0]._id, ...existing.data[0], role, tag }
}
