const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event = {}) => {
  const wxContext = cloud.getWXContext()
  const activityId = event.activityId
  const userResult = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  if (!userResult.data.length) throw new Error('请先登录')
  const user = userResult.data[0]
  const activity = await db.collection('activities').doc(activityId).get()
  if (activity.data.status === 'ended') throw new Error('活动已结束，不能继续加入')

  const existing = await db.collection('participants').where({ activityId, userId: user._id }).limit(1).get()
  if (existing.data.length) return { ok: true, participant: existing.data[0] }

  const count = await db.collection('participants').where({ activityId }).count()
  if (count.total >= activity.data.totalStations) {
    await db.collection('activities').doc(activityId).update({ data: { joinable: false, updatedAt: db.serverDate() } })
    throw new Error('参与队列已满')
  }

  const participant = {
    activityId,
    userId: user._id,
    name: user.nickname,
    station: count.total + 1,
    status: 'waiting',
    createdAt: db.serverDate()
  }
  const created = await db.collection('participants').add({ data: participant })

  if (activity.data.status === 'not_started') {
    const queue = await db.collection('participants').where({ activityId }).orderBy('station', 'asc').get()
    for (let index = 0; index < queue.data.length; index += 1) {
      await db.collection('participants').doc(queue.data[index]._id).update({
        data: { status: index === 0 ? 'current' : 'waiting', updatedAt: db.serverDate() }
      })
    }
    await db.collection('activities').doc(activityId).update({
      data: {
        status: 'in_progress',
        currentStation: 1,
        currentUserId: queue.data[0] ? queue.data[0].userId : user._id,
        nextUserId: queue.data[1] ? queue.data[1].userId : '',
        joinable: count.total + 1 < activity.data.totalStations,
        updatedAt: db.serverDate()
      }
    })
  } else {
    await db.collection('activities').doc(activityId).update({
      data: { joinable: count.total + 1 < activity.data.totalStations, updatedAt: db.serverDate() }
    })
  }

  return { ok: true, participant: { _id: created._id, ...participant } }
}
