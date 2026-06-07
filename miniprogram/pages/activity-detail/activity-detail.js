const api = require('../../utils/api')
const status = require('../../utils/status')

function decorateActivity(activity, myParticipant) {
  const statusText = status.activityStatusText(activity.status)
  const isEnded = activity.status === 'ended'
  return {
    ...activity,
    statusText,
    statusClass: status.activityStatusClass(activity.status),
    badgeText: activity.status === 'not_started' && activity.joinable ? '可加入' : statusText,
    hasJoined: !!myParticipant,
    canJoin: activity.joinable && !isEnded && !myParticipant,
    canRequestHandoff: activity.status === 'in_progress' && activity.currentStation < (activity.stationCount || activity.totalStations),
    canConfirmHandoff: activity.status === 'in_progress',
    canUploadWork: activity.status === 'in_progress',
    progressStation: isEnded ? (activity.stationCount || activity.currentStation || 0) : activity.currentStation || 0
  }
}

Page({
  data: {
    id: '',
    activity: null,
    participants: [],
    works: [],
    currentName: '待开始',
    nextName: '暂无',
    workTitle: ''
  },

  onLoad(options) {
    this.setData({ id: options.id || 'act001' })
    this.loadData()
  },

  onShow() {
    if (this.data.id) this.loadData()
  },

  loadData() {
    api.getActivityDetail({ activityId: this.data.id }).then((res) => {
      const current = res.participants.find((item) => item.station === res.activity.currentStation)
      const next = res.participants.find((item) => item.station === res.activity.currentStation + 1)
      this.setData({
        activity: decorateActivity(res.activity, res.myParticipant),
        participants: res.participants,
        works: res.works,
        currentName: current ? current.name : '待开始',
        nextName: next ? next.name : '暂无'
      })
    })
  },

  join() {
    wx.navigateTo({ url: `/pages/join/join?id=${this.data.id}` })
  },

  openWork(event) {
    wx.navigateTo({ url: `/pages/work-detail/work-detail?id=${event.currentTarget.dataset.id}` })
  },

  requestHandoff() {
    api.requestHandoff({ activityId: this.data.id }).then(() => {
      wx.showToast({ title: '已发起交接', icon: 'success' })
      this.loadData()
    }).catch((err) => {
      wx.showToast({ title: err.message || '不能发起交接', icon: 'none' })
    })
  },

  confirmHandoff() {
    api.confirmHandoff({ activityId: this.data.id }).then(() => {
      wx.showToast({ title: '已确认接收', icon: 'success' })
      this.loadData()
    }).catch((err) => {
      wx.showToast({ title: err.message || '不能确认交接', icon: 'none' })
    })
  },

  onWorkTitleInput(event) {
    this.setData({ workTitle: event.detail.value })
  },

  uploadWork() {
    api.uploadWork({ activityId: this.data.id, title: this.data.workTitle }).then(() => {
      wx.showToast({ title: '作品已上传', icon: 'success' })
      this.setData({ workTitle: '' })
      this.loadData()
    }).catch((err) => {
      wx.showToast({ title: err.message || '不能上传作品', icon: 'none' })
    })
  }
})
