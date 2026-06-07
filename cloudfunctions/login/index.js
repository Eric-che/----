const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async () => {
  const wxContext = cloud.getWXContext()
  const now = db.serverDate()
  const existing = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  if (existing.data.length) return existing.data[0]

  const user = {
    _openid: wxContext.OPENID,
    nickname: 'hope',
    role: 'participant',
    tag: '摄影社成员',
    organization: '中山大学 · 校园创作计划',
    avatar: '/assets/camera-avatar.svg',
    createdAt: now,
    updatedAt: now
  }
  const created = await db.collection('users').add({ data: user })
  return { _id: created._id, ...user }
}
