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
    stats: { not_started: 0, in_progress: 0, ended: 0 },
    activities: [],
    focus: null,
    participants: [],
    works: [],
    currentName: '待开始',
    nextName: '暂无',
    activeStatus: '',
    filterTitle: '全部活动'
  },

  onLoad(options) {
    this.setData({ activeStatus: options.status || '' })
    this.loadData()
  },

  onShow() {
    const statusFilter = wx.getStorageSync('activityStatusFilter')
    if (statusFilter) {
      wx.removeStorageSync('activityStatusFilter')
      this.setData({ activeStatus: statusFilter === '__all__' ? '' : statusFilter })
    }
    this.loadData()
  },

  loadData() {
    api.listActivities({ status: this.data.activeStatus }).then((res) => {
      const activities = res.activities.map(decorateActivity)
      const focus = activities.find((item) => item.status === 'in_progress') || activities[0]
      this.setData({
        stats: res.stats,
        activities,
        focus: focus || null,
        filterTitle: this.getFilterTitle(),
        participants: focus ? this.data.participants : [],
        works: focus ? this.data.works : [],
        currentName: focus ? this.data.currentName : '待开始',
        nextName: focus ? this.data.nextName : '暂无'
      })
      if (focus) this.loadFocus(focus.id)
    })
  },

  getFilterTitle() {
    if (this.data.activeStatus === 'not_started') return '准备开始活动'
    if (this.data.activeStatus === 'in_progress') return '进行中活动'
    if (this.data.activeStatus === 'ended') return '已结束活动'
    return '全部活动'
  },

  loadFocus(activityId) {
    api.getActivityDetail({ activityId }).then((res) => {
      const current = res.participants.find((item) => item.station === res.activity.currentStation)
      const next = res.participants.find((item) => item.station === res.activity.currentStation + 1)
      this.setData({
        focus: {
          ...res.activity,
          statusText: status.activityStatusText(res.activity.status),
          statusClass: status.activityStatusClass(res.activity.status),
          badgeText: res.activity.status === 'not_started' && res.activity.joinable ? '可加入' : status.activityStatusText(res.activity.status)
        },
        participants: res.participants,
        works: res.works.slice(0, 3),
        currentName: current ? current.name : '待开始',
        nextName: next ? next.name : '暂无'
      })
    })
  },

  selectStatus(event) {
    this.setData({ activeStatus: event.currentTarget.dataset.status || '' })
    this.loadData()
  },

  openDetail() {
    if (!this.data.focus) return
    wx.navigateTo({ url: `/pages/activity-detail/activity-detail?id=${this.data.focus.id}` })
  },

  openListDetail(event) {
    wx.navigateTo({ url: `/pages/activity-detail/activity-detail?id=${event.currentTarget.dataset.id}` })
  },

  openWork(event) {
    wx.navigateTo({ url: `/pages/work-detail/work-detail?id=${event.currentTarget.dataset.id}` })
  },

  toggleLike(event) {
    const workId = event.currentTarget.dataset.id
    api.toggleLike({ workId }).then(() => this.loadFocus(this.data.focus.id))
  }
})
