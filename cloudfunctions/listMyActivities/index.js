const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async () => {
  const wxContext = cloud.getWXContext()
  const userResult = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  const user = userResult.data[0] || null
  if (!user) return { user: null, notifications: [], activities: [] }

  const [joined, notifications] = await Promise.all([
    db.collection('participants').where({ userId: user._id }).get(),
    db.collection('notifications').where({ userId: user._id }).orderBy('createdAt', 'desc').get()
  ])

  const activities = []
  for (const item of joined.data) {
    const activity = await db.collection('activities').doc(item.activityId).get()
    activities.push({
      id: item._id,
      activityId: item.activityId,
      cameraModel: activity.data.cameraModel,
      location: activity.data.location,
      dateRange: activity.data.dateRange,
      currentStation: activity.data.currentStation,
      userStation: item.station,
      status: item.status,
      nextHandoffTime: activity.data.nextHandoffTime
    })
  }

  return {
    user: { id: user._id, ...user },
    notifications: notifications.data.map((item) => ({ id: item._id, ...item })),
    activities
  }
}
