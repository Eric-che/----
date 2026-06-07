const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()
const _ = db.command

exports.main = async (event = {}) => {
  const wxContext = cloud.getWXContext()
  const userResult = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  const user = userResult.data[0]
  if (!user) throw new Error('请先登录')

  const comment = await db.collection('comments').doc(event.commentId).get()
  if (comment.data.userId !== user._id && user.role !== 'organizer') throw new Error('无权删除该评论')

  await db.collection('comments').doc(event.commentId).remove()
  await db.collection('works').doc(comment.data.workId).update({ data: { commentCount: _.inc(-1) } })
  return { ok: true }
}
