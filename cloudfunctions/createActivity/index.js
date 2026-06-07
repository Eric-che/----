const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event = {}) => {
  const wxContext = cloud.getWXContext()
  const userResult = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  const user = userResult.data[0]
  if (!user || user.role !== 'organizer') throw new Error('仅组织者可创建活动')

  const now = db.serverDate()
  const data = {
    title: event.title,
    cameraModel: event.cameraModel,
    status: event.status || 'not_started',
    location: event.location,
    dateRange: event.dateRange,
    totalStations: Number(event.totalStations || 6),
    currentStation: 0,
    currentUserId: '',
    nextUserId: '',
    nextHandoffTime: event.nextHandoffTime || '',
    organizer: user.organization || '校园创作计划',
    organizerId: user._id,
    coverImage: event.coverImage || '/assets/camera-cover.svg',
    joinable: true,
    rules: event.rules || ['请按时交接相机', '拍摄后上传 1 张代表作品', '请保持设备完好'],
    createdAt: now,
    updatedAt: now
  }
  const created = await db.collection('activities').add({ data })
  return { _id: created._id, ...data }
}
