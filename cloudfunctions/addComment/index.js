const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()
const _ = db.command

exports.main = async (event = {}) => {
  const wxContext = cloud.getWXContext()
  const userResult = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  const user = userResult.data[0]
  const content = (event.content || '').trim()
  if (!user) throw new Error('请先登录')
  if (!content) throw new Error('评论不能为空')

  const data = {
    workId: event.workId,
    userId: user._id,
    userName: user.nickname,
    content,
    createdAt: db.serverDate()
  }
  const created = await db.collection('comments').add({ data })
  await db.collection('works').doc(event.workId).update({ data: { commentCount: _.inc(1) } })
  return { _id: created._id, ...data }
}
