const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event = {}) => {
  const wxContext = cloud.getWXContext()
  const userResult = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  const user = userResult.data[0]
  if (!user || user.role !== 'organizer') throw new Error('仅组织者可管理内容')

  if (event.type === 'work') {
    await db.collection('works').doc(event.id).update({
      data: { hidden: event.action === 'hide', moderatedAt: db.serverDate() }
    })
  }

  if (event.type === 'comment' && event.action === 'delete') {
    await db.collection('comments').doc(event.id).remove()
  }

  return { ok: true }
}
