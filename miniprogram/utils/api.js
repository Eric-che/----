const mock = require('./mock')

const USE_CLOUD = false

function call(name, data = {}) {
  if (USE_CLOUD && wx.cloud) {
    return wx.cloud.callFunction({ name, data }).then((res) => res.result)
  }
  if (!mock[name]) {
    return Promise.reject(new Error(`未实现的接口：${name}`))
  }
  return mock[name](data)
}

module.exports = {
  login: (data) => call('login', data),
  listActivities: (data) => call('listActivities', data),
  getActivityDetail: (data) => call('getActivityDetail', data),
  listMyActivities: (data) => call('listMyActivities', data),
  joinActivity: (data) => call('joinActivity', data),
  toggleLike: (data) => call('toggleLike', data),
  addComment: (data) => call('addComment', data),
  deleteComment: (data) => call('deleteComment', data),
  getWorkDetail: (data) => call('getWorkDetail', data),
  requestHandoff: (data) => call('requestHandoff', data),
  confirmHandoff: (data) => call('confirmHandoff', data),
  uploadWork: (data) => call('uploadWork', data),
  createActivity: (data) => call('createActivity', data),
  updateActivity: (data) => call('updateActivity', data),
  reorderParticipants: (data) => call('reorderParticipants', data),
  moderateContent: (data) => call('moderateContent', data),
  adminDashboard: (data) => call('adminDashboard', data),
  switchRole: (data) => call('switchRole', data)
}
