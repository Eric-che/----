const api = require('../../utils/api')
const status = require('../../utils/status')

Page({
  data: {
    user: null,
    notifications: [],
    activities: []
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    api.listMyActivities().then((res) => {
      this.setData({
        user: res.user,
        notifications: res.notifications,
        activities: res.activities.map((item) => ({
          ...item,
          statusText: status.participationStatusText(item.status),
          statusClass: item.status === 'handoff_overdue' ? 'red' : item.status === 'current' || item.status === 'handoff_pending' ? 'green' : ''
        }))
      })
    })
  },

  openActivity(event) {
    wx.navigateTo({
      url: `/pages/activity-detail/activity-detail?id=${event.currentTarget.dataset.id}`
    })
  },

  openAdmin() {
    wx.navigateTo({ url: '/pages/admin/index/index' })
  },

  switchRole(event) {
    const role = event.currentTarget.dataset.role
    api.switchRole({ role }).then(() => {
      wx.showToast({ title: role === 'organizer' ? '管理员视角' : '用户视角', icon: 'none' })
      this.loadData()
    })
  },

  openSettings() {
    wx.showToast({ title: '设置入口已预留', icon: 'none' })
  }
})
