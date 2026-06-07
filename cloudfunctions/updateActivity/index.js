const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event = {}) => {
  const wxContext = cloud.getWXContext()
  const userResult = await db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  const user = userResult.data[0]
  if (!user || user.role !== 'organizer') throw new Error('仅组织者可编辑活动')

  const id = event.id || event._id
  const current = await db.collection('activities').doc(id).get()
  const data = { ...event, updatedAt: db.serverDate() }
  delete data.id
  delete data._id

  if (current.data.status === 'ended' && data.status !== 'ended') {
    const queue = await db.collection('participants').where({ activityId: id }).orderBy('station', 'asc').get()
    const nextStatus = data.status === 'in_progress' && queue.data.length ? 'in_progress' : 'not_started'
    data.status = nextStatus
    data.currentStation = nextStatus === 'in_progress' ? 1 : 0
    data.currentUserId = nextStatus === 'in_progress' && queue.data[0] ? queue.data[0].userId : ''
    data.nextUserId = nextStatus === 'in_progress' && queue.data[1] ? queue.data[1].userId : queue.data[0] ? queue.data[0].userId : ''
    data.nextHandoffTime = data.nextHandoffTime === '已结束' ? '待设置' : data.nextHandoffTime || '待设置'
    data.joinable = queue.data.length < Number(data.totalStations || current.data.totalStations || 0)

    for (let index = 0; index < queue.data.length; index += 1) {
      await db.collection('participants').doc(queue.data[index]._id).update({
        data: {
          status: nextStatus === 'in_progress' && index === 0 ? 'current' : 'registered',
          updatedAt: db.serverDate()
        }
      })
    }
  }

  if (data.status === 'ended') {
    const count = await db.collection('participants').where({ activityId: id }).count()
    data.currentStation = count.total || Number(data.totalStations || current.data.totalStations || 0)
    data.currentUserId = ''
    data.nextUserId = ''
    data.nextHandoffTime = '已结束'
    data.joinable = false
  }

  await db.collection('activities').doc(id).update({ data })
  return { ok: true }
}
