const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()
exports.main = async (event = {}) => {
  const status = event.status || ''
  const keyword = (event.keyword || '').trim()
  const where = {}
  if (status) where.status = status

  const [activities, notStarted, inProgress, ended] = await Promise.all([
    db.collection('activities').where(where).orderBy('createdAt', 'desc').get(),
    db.collection('activities').where({ status: 'not_started' }).count(),
    db.collection('activities').where({ status: 'in_progress' }).count(),
    db.collection('activities').where({ status: 'ended' }).count()
  ])

  const filtered = keyword
    ? activities.data.filter((item) => {
      return [item.title, item.cameraModel, item.location, item.status].join(' ').toLowerCase().indexOf(keyword.toLowerCase()) > -1
    })
    : activities.data
  const normalized = []
  for (const item of filtered) {
    const count = await db.collection('participants').where({ activityId: item._id }).count()
    normalized.push({
      id: item._id,
      ...item,
      participantCount: count.total,
      stationCount: count.total || item.totalStations
    })
  }

  return {
    stats: {
      not_started: notStarted.total,
      in_progress: inProgress.total,
      ended: ended.total
    },
    activities: normalized,
    recommended: normalized.filter((item) => item.status !== 'ended').slice(0, 4)
  }
}
