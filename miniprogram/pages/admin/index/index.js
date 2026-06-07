const api = require('../../../utils/api')
const status = require('../../../utils/status')

Page({
  data: {
    user: null,
    activities: [],
    cameras: [],
    pendingHandoffs: [],
    selectedIds: [],
    batchMode: false
  },

  onLoad() {
    this.loadData()
  },

  onShow() {
    this.loadData()
  },

  loadData() {
    api.adminDashboard().then((res) => {
      const selectedSet = this.data.selectedIds.reduce((map, id) => {
        map[id] = true
        return map
      }, {})
      this.setData({
        user: res.user,
        activities: res.activities.map((item) => ({
          ...item,
          statusText: status.activityStatusText(item.status),
          statusClass: status.activityStatusClass(item.status),
          selected: !!selectedSet[item.id]
        })),
        cameras: res.cameras,
        pendingHandoffs: res.pendingHandoffs
      })
    }).catch((err) => {
      wx.showToast({ title: err.message || '不能进入管理台', icon: 'none' })
      this.setData({ user: null, activities: [], cameras: [], pendingHandoffs: [] })
    })
  },

  createActivity() {
    wx.navigateTo({ url: '/pages/admin/activity-form/activity-form' })
  },

  openActivity(event) {
    wx.navigateTo({ url: `/pages/activity-detail/activity-detail?id=${event.currentTarget.dataset.id}` })
  },

  editActivity(event) {
    wx.navigateTo({ url: `/pages/admin/activity-form/activity-form?id=${event.currentTarget.dataset.id}` })
  },

  manageParticipants(event) {
    wx.navigateTo({ url: `/pages/admin/participants/participants?id=${event.currentTarget.dataset.id}` })
  },

  openModeration() {
    wx.navigateTo({ url: '/pages/admin/moderation/moderation' })
  },

  toggleBatchMode() {
    this.setData({
      batchMode: !this.data.batchMode,
      selectedIds: []
    })
    this.loadData()
  },

  toggleSelection(event) {
    const id = event.currentTarget.dataset.id
    const selectedIds = this.data.selectedIds.includes(id)
      ? this.data.selectedIds.filter((item) => item !== id)
      : this.data.selectedIds.concat(id)
    this.setData({ selectedIds })
    this.loadData()
  },

  selectAll() {
    this.setData({ selectedIds: this.data.activities.map((item) => item.id) })
    this.loadData()
  },

  clearSelection() {
    this.setData({ selectedIds: [] })
    this.loadData()
  },

  batchRestart() {
    const targets = this.data.activities.filter((item) => this.data.selectedIds.includes(item.id))
    if (!targets.length) {
      wx.showToast({ title: '请先选择项目', icon: 'none' })
      return
    }
    Promise.all(targets.map((item) => api.updateActivity({
      id: item.id,
      title: item.title,
      cameraModel: item.cameraModel,
      location: item.location,
      dateRange: item.dateRange,
      totalStations: item.totalStations,
      nextHandoffTime: item.nextHandoffTime === '已结束' ? '待设置' : item.nextHandoffTime,
      status: 'not_started'
    }))).then(() => {
      wx.showToast({ title: '已批量重启', icon: 'success' })
      this.setData({ selectedIds: [], batchMode: false })
      this.loadData()
    }).catch((err) => {
      wx.showToast({ title: err.message || '批量重启失败', icon: 'none' })
    })
  },

  batchEnd() {
    const targets = this.data.activities.filter((item) => this.data.selectedIds.includes(item.id))
    if (!targets.length) {
      wx.showToast({ title: '请先选择项目', icon: 'none' })
      return
    }
    Promise.all(targets.map((item) => api.updateActivity({
      id: item.id,
      title: item.title,
      cameraModel: item.cameraModel,
      location: item.location,
      dateRange: item.dateRange,
      totalStations: item.totalStations,
      nextHandoffTime: '已结束',
      status: 'ended'
    }))).then(() => {
      wx.showToast({ title: '已批量结束', icon: 'success' })
      this.setData({ selectedIds: [], batchMode: false })
      this.loadData()
    }).catch((err) => {
      wx.showToast({ title: err.message || '批量结束失败', icon: 'none' })
    })
  }
})
