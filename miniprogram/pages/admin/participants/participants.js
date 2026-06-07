const api = require('../../../utils/api')

Page({
  data: {
    id: '',
    activity: null,
    participants: []
  },

  onLoad(options) {
    this.setData({ id: options.id || 'act001' })
    this.loadData()
  },

  loadData() {
    api.getActivityDetail({ activityId: this.data.id }).then((res) => {
      this.setData({ activity: res.activity, participants: res.participants })
    })
  },

  moveUp(event) {
    const index = event.currentTarget.dataset.index
    if (index <= 0) return
    const queue = this.data.participants.slice()
    const temp = queue[index - 1]
    queue[index - 1] = queue[index]
    queue[index] = temp
    this.setData({ participants: queue.map((item, i) => ({ ...item, station: i + 1 })) })
  },

  moveDown(event) {
    const index = event.currentTarget.dataset.index
    const queue = this.data.participants.slice()
    if (index >= queue.length - 1) return
    const temp = queue[index + 1]
    queue[index + 1] = queue[index]
    queue[index] = temp
    this.setData({ participants: queue.map((item, i) => ({ ...item, station: i + 1 })) })
  },

  saveQueue() {
    api.reorderParticipants({ activityId: this.data.id, queue: this.data.participants }).then(() => {
      wx.showToast({ title: '队列已保存', icon: 'success' })
      this.loadData()
    })
  }
})
