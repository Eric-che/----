const api = require('../../utils/api')

Page({
  data: {
    id: '',
    activity: null,
    joined: false
  },

  onLoad(options) {
    const id = options.id || 'act001'
    this.setData({ id })
    api.getActivityDetail({ activityId: id }).then((res) => {
      this.setData({ activity: res.activity })
    })
  },

  confirmJoin() {
    api.login().then(() => api.joinActivity({ activityId: this.data.id })).then(() => {
      this.setData({ joined: true })
      wx.showToast({ title: '报名成功', icon: 'success' })
      setTimeout(() => {
        wx.navigateBack()
      }, 500)
    }).catch((err) => {
      wx.showToast({ title: err.message || '不能报名', icon: 'none' })
    })
  },

  backToDetail() {
    wx.redirectTo({ url: `/pages/activity-detail/activity-detail?id=${this.data.id}` })
  }
})
