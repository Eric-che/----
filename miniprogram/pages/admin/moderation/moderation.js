const api = require('../../../utils/api')

Page({
  data: {
    works: [],
    comments: []
  },

  onLoad() {
    this.loadData()
  },

  loadData() {
    api.adminDashboard().then((res) => {
      this.setData({
        works: res.works,
        comments: []
      })
    })
  },

  hideWork(event) {
    api.moderateContent({ type: 'work', id: event.currentTarget.dataset.id, action: 'hide' }).then(() => {
      wx.showToast({ title: '已隐藏作品', icon: 'success' })
      this.loadData()
    })
  },

  showWork(event) {
    api.moderateContent({ type: 'work', id: event.currentTarget.dataset.id, action: 'show' }).then(() => {
      wx.showToast({ title: '已恢复作品', icon: 'success' })
      this.loadData()
    })
  }
})
