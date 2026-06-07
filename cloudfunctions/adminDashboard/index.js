const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async () => {
  const wxContext = cloud.getWXContext()
  const userResult = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  const user = userResult.data[0]
  if (!user || user.role !== 'organizer') throw new Error('仅组织者可访问管理台')

  const [activities, cameras, pendingHandoffs, works] = await Promise.all([
    db.collection('activities').where({ organizerId: user._id }).orderBy('createdAt', 'desc').get(),
    db.collection('cameras').get(),
    db.collection('handoffLogs').where({ status: 'requested' }).orderBy('createdAt', 'desc').get(),
    db.collection('works').orderBy('createdAt', 'desc').get()
  ])

  const normalizedActivities = []
  for (const item of activities.data) {
    const count = await db.collection('participants').where({ activityId: item._id }).count()
    normalizedActivities.push({
      id: item._id,
      ...item,
      participantCount: count.total,
      stationCount: count.total || item.totalStations
    })
  }

  const normalizedHandoffs = []
  for (const item of pendingHandoffs.data) {
    let activityTitle = '未知活动'
    let fromName = '当前持有人'
    let toName = '下一位'
    try {
      const activity = await db.collection('activities').doc(item.activityId).get()
      activityTitle = activity.data.title
    } catch (error) {}
    if (item.fromUserId) {
      const from = await db.collection('users').doc(item.fromUserId).get().catch(() => null)
      if (from && from.data) fromName = from.data.nickname
    }
    if (item.toUserId) {
      const to = await db.collection('users').doc(item.toUserId).get().catch(() => null)
      if (to && to.data) toName = to.data.nickname
    }
    normalizedHandoffs.push({ id: item._id, ...item, activityTitle, fromName, toName })
  }

  return {
    user: { id: user._id, ...user },
    activities: normalizedActivities,
    cameras: cameras.data.map((item) => ({ id: item._id, ...item })),
    pendingHandoffs: normalizedHandoffs,
    works: works.data.map((item) => ({ id: item._id, ...item }))
  }
}
