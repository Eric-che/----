App({
  globalData: {
    envId: 'camera-drift-dev',
    user: null
  },

  onLaunch() {
    if (wx.cloud) {
      wx.cloud.init({
        env: this.globalData.envId,
        traceUser: true
      })
    }
  }
})
