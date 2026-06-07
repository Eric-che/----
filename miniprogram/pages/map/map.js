const api = require('../../utils/api')

Page({
  data: {
    latitude: 23.0967,
    longitude: 113.2972,
    markers: [],
    activities: []
  },

  onLoad() {
    api.listActivities().then((res) => {
      const activities = res.activities.map((item) => ({
        ...item,
        badgeText: item.status === 'ended' ? '已结束' : item.status === 'in_progress' ? '漂流中' : item.joinable ? '可加入' : '准备开始',
        badgeClass: item.status === 'ended' ? '' : item.status === 'in_progress' ? 'green' : ''
      }))
      this.setData({
        activities,
        markers: activities.map((item, index) => ({
          id: index + 1,
          latitude: item.coordinate.latitude,
          longitude: item.coordinate.longitude,
          title: item.cameraModel,
          width: 28,
          height: 28
        }))
      })
    })
  },

  openDetail(event) {
    wx.navigateTo({ url: `/pages/activity-detail/activity-detail?id=${event.currentTarget.dataset.id}` })
  }
})
