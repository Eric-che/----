const api = require('../../utils/api')
const status = require('../../utils/status')

function decorateActivity(item) {
  const statusText = status.activityStatusText(item.status)
  return {
    ...item,
    statusText,
    statusClass: status.activityStatusClass(item.status),
    badgeText: item.status === 'not_started' && item.joinable ? '可加入' : statusText
  }
}

Page({
  data: {
    keyword: '',
    stats: { not_started: 0, in_progress: 0, ended: 0 },
    recommended: []
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    api.listActivities({ keyword: this.data.keyword }).then((res) => {
      this.setData({
        stats: res.stats,
        recommended: res.recommended.map(decorateActivity)
      })
    })
  },

  onKeywordInput(event) {
    this.setData({ keyword: event.detail.value })
  },

  onSearch() {
    this.loadData()
  },

  openStatus(event) {
    wx.setStorageSync('activityStatusFilter', event.currentTarget.dataset.status)
    wx.switchTab({
      url: '/pages/activities/activities'
    })
  },

  openDetail(event) {
    wx.navigateTo({
      url: `/pages/activity-detail/activity-detail?id=${event.currentTarget.dataset.id}`
    })
  },

  openMap() {
    wx.navigateTo({ url: '/pages/map/map' })
  },

  openRules() {
    wx.navigateTo({ url: '/pages/rules/rules' })
  },

  openAvailable() {
    wx.setStorageSync('activityStatusFilter', '__all__')
    wx.switchTab({ url: '/pages/activities/activities' })
  }
})
