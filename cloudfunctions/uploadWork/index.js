const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event = {}) => {
  const wxContext = cloud.getWXContext()
  const userResult = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  const user = userResult.data[0]
  if (!user) throw new Error('请先登录')

  const data = {
    activityId: event.activityId,
    userId: user._id,
    userName: user.nickname,
    imageUrl: event.imageUrl,
    title: event.title || '我的代表作品',
    likeCount: 0,
    commentCount: 0,
    hidden: false,
    createdAt: db.serverDate()
  }
  const created = await db.collection('works').add({ data })
  return { _id: created._id, ...data }
}
