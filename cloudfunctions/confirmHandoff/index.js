const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event = {}) => {
  const activityId = event.activityId
  const activityResult = await db.collection('activities').doc(activityId).get()
  const activity = activityResult.data
  const currentStation = activity.currentStation
  if (activity.status === 'ended') throw new Error('活动已结束，不能继续交接')
  if (activity.status !== 'in_progress') throw new Error('活动尚未开始')
  const stationCountResult = await db.collection('participants').where({ activityId }).count()
  const effectiveStations = stationCountResult.total || activity.totalStations

  const current = await db.collection('participants').where({ activityId, station: currentStation }).limit(1).get()
  if (current.data[0]) {
    await db.collection('participants').doc(current.data[0]._id).update({
      data: { status: 'completed', updatedAt: db.serverDate() }
    })
  }

  const nextStation = currentStation + 1
  if (currentStation >= effectiveStations) {
    await db.collection('activities').doc(activityId).update({
      data: {
        status: 'ended',
        currentStation: effectiveStations,
        currentUserId: '',
        nextUserId: '',
        nextHandoffTime: '已结束',
        joinable: false,
        updatedAt: db.serverDate()
      }
    })
    await db.collection('handoffLogs').where({ activityId, status: 'requested' }).update({
      data: { status: 'confirmed', confirmedAt: db.serverDate() }
    })
    return { ok: true, ended: true }
  }

  const next = await db.collection('participants').where({ activityId, station: nextStation }).limit(1).get()
  const following = await db.collection('participants').where({ activityId, station: nextStation + 1 }).limit(1).get()

  if (next.data[0]) {
    await db.collection('participants').doc(next.data[0]._id).update({
      data: { status: 'current', updatedAt: db.serverDate() }
    })
    await db.collection('activities').doc(activityId).update({
      data: {
        status: 'in_progress',
        currentStation: nextStation,
        currentUserId: next.data[0].userId,
        nextUserId: following.data[0] ? following.data[0].userId : '',
        joinable: nextStation < activity.totalStations,
        updatedAt: db.serverDate()
      }
    })
  } else {
    await db.collection('activities').doc(activityId).update({
      data: {
        status: 'ended',
        currentStation: effectiveStations,
        currentUserId: '',
        nextUserId: '',
        nextHandoffTime: '已结束',
        joinable: false,
        updatedAt: db.serverDate()
      }
    })
  }

  await db.collection('handoffLogs').where({ activityId, status: 'requested' }).update({
    data: { status: 'confirmed', confirmedAt: db.serverDate() }
  })

  return { ok: true }
}
