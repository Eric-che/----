const api = require('../../../utils/api')

Page({
  data: {
    id: '',
    originalStatus: '',
    form: {
      title: '',
      cameraModel: '',
      location: '',
      dateRange: '',
      totalStations: 6,
      nextHandoffTime: '',
      status: 'not_started'
    }
  },

  onLoad(options) {
    if (!options.id) return
    api.getActivityDetail({ activityId: options.id }).then((res) => {
      this.setData({
        id: options.id,
        originalStatus: res.activity.status,
        form: {
          title: res.activity.title,
          cameraModel: res.activity.cameraModel,
          location: res.activity.location,
          dateRange: res.activity.dateRange,
          totalStations: res.activity.totalStations,
          nextHandoffTime: res.activity.nextHandoffTime,
          status: res.activity.status
        }
      })
    })
  },

  onFieldInput(event) {
    const field = event.currentTarget.dataset.field
    this.setData({ [`form.${field}`]: event.detail.value })
  },

  chooseStatus(event) {
    this.setData({ 'form.status': event.currentTarget.dataset.status })
  },

  submit() {
    const payload = { ...this.data.form, id: this.data.id }
    const action = this.data.id ? api.updateActivity(payload) : api.createActivity(payload)
    action.then(() => {
      wx.showToast({ title: '已保存', icon: 'success' })
      wx.navigateBack()
    }).catch((err) => {
      wx.showToast({ title: err.message || '保存失败', icon: 'none' })
    })
  },

  restartActivity() {
    if (!this.data.id) return
    api.updateActivity({
      ...this.data.form,
      id: this.data.id,
      status: 'not_started',
      nextHandoffTime: this.data.form.nextHandoffTime === '已结束' ? '待设置' : this.data.form.nextHandoffTime
    }).then(() => {
      wx.showToast({ title: '项目已重新开始', icon: 'success' })
      wx.navigateBack()
    }).catch((err) => {
      wx.showToast({ title: err.message || '重启失败', icon: 'none' })
    })
  }
})
