const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event = {}) => {
  const workId = event.workId
  const [work, comments] = await Promise.all([
    db.collection('works').doc(workId).get(),
    db.collection('comments').where({ workId }).orderBy('createdAt', 'desc').get()
  ])
  return {
    work: { id: work.data._id, ...work.data },
    comments: comments.data.map((item) => ({ id: item._id, ...item }))
  }
}
