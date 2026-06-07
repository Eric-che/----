const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event = {}) => {
  const activityId = event.activityId
  const activity = await db.collection('activities').doc(activityId).get()
  if (activity.data.status === 'ended') throw new Error('活动已结束')
  if (activity.data.status !== 'in_progress') throw new Error('活动尚未开始')
  const stationCount = await db.collection('participants').where({ activityId }).count()
  const effectiveStations = stationCount.total || activity.data.totalStations
  if (activity.data.currentStation >= effectiveStations) {
    throw new Error('最后一站完成后请直接确认结束活动')
  }

  const current = await db.collection('participants').where({
    activityId,
    station: activity.data.currentStation
  }).limit(1).get()

  if (current.data[0]) {
    await db.collection('participants').doc(current.data[0]._id).update({
      data: { status: 'handoff_pending', updatedAt: db.serverDate() }
    })
  }

  const data = {
    activityId,
    fromUserId: activity.data.currentUserId,
    toUserId: activity.data.nextUserId,
    status: 'requested',
    createdAt: db.serverDate()
  }
  const created = await db.collection('handoffLogs').add({ data })
  return { _id: created._id, ...data }
}
