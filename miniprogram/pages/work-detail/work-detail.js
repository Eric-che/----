const api = require('../../utils/api')

Page({
  data: {
    id: '',
    work: null,
    comments: [],
    commentText: ''
  },

  onLoad(options) {
    this.setData({ id: options.id || 'work001' })
    this.loadData()
  },

  loadData() {
    api.getWorkDetail({ workId: this.data.id }).then((res) => {
      this.setData({ work: res.work, comments: res.comments })
    })
  },

  toggleLike() {
    api.toggleLike({ workId: this.data.id }).then(() => this.loadData())
  },

  onCommentInput(event) {
    this.setData({ commentText: event.detail.value })
  },

  addComment() {
    api.addComment({ workId: this.data.id, content: this.data.commentText }).then(() => {
      this.setData({ commentText: '' })
      this.loadData()
    }).catch((err) => {
      wx.showToast({ title: err.message, icon: 'none' })
    })
  },

  deleteComment(event) {
    api.deleteComment({ commentId: event.currentTarget.dataset.id }).then(() => this.loadData())
  }
})
