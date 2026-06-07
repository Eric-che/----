const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()
const _ = db.command

exports.main = async (event = {}) => {
  const wxContext = cloud.getWXContext()
  const userResult = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  const user = userResult.data[0]
  if (!user) throw new Error('请先登录')

  const workId = event.workId
  const existing = await db.collection('likes').where({ workId, userId: user._id }).limit(1).get()
  if (existing.data.length) {
    await db.collection('likes').doc(existing.data[0]._id).remove()
    await db.collection('works').doc(workId).update({ data: { likeCount: _.inc(-1) } })
    return { liked: false }
  }

  await db.collection('likes').add({ data: { workId, userId: user._id, createdAt: db.serverDate() } })
  await db.collection('works').doc(workId).update({ data: { likeCount: _.inc(1) } })
  return { liked: true }
}
