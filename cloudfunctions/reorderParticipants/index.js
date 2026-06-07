const cloud = require('wx-server-sdk')

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV })

const db = cloud.database()

exports.main = async (event = {}) => {
  const queue = event.queue || []
  for (let index = 0; index < queue.length; index += 1) {
    const item = queue[index]
    if (item._id) {
      await db.collection('participants').doc(item._id).update({
        data: { station: index + 1, updatedAt: db.serverDate() }
      })
    }
  }
  return { ok: true }
}
