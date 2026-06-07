const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()
const _ = db.command

exports.main = async (event = {}) => {
  const activityId = event.activityId
  const wxContext = cloud.getWXContext()
  const activityResult = await db.collection('activities').doc(activityId).get()
  const [participants, works, cameras, userResult] = await Promise.all([
    db.collection('participants').where({ activityId }).orderBy('station', 'asc').get(),
    db.collection('works').where({ activityId, hidden: _.neq(true) }).orderBy('createdAt', 'desc').get(),
    db.collection('cameras').get(),
    db.collection('users').where({ _openid: wxContext.OPENID }).limit(1).get()
  ])
  const user = userResult.data[0]
  const myParticipant = user ? participants.data.find((item) => item.userId === user._id) : null
  return {
    activity: {
      id: activityResult.data._id,
      ...activityResult.data,
      participantCount: participants.data.length,
      stationCount: participants.data.length || activityResult.data.totalStations
    },
    participants: participants.data.map((item) => ({ id: item._id, ...item })),
    myParticipant: myParticipant ? { id: myParticipant._id, ...myParticipant } : null,
    works: works.data.map((item) => ({ id: item._id, ...item })),
    cameras: cameras.data.map((item) => ({ id: item._id, ...item }))
  }
}
