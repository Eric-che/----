const ACTIVITY_STATUS = {
  not_started: { text: '准备开始', className: '' },
  in_progress: { text: '进行中', className: 'green' },
  ended: { text: '已结束', className: '' }
}

const PARTICIPATION_STATUS = {
  registered: '已报名',
  waiting_my_turn: '待轮到我',
  current: '当前轮到我',
  handoff_pending: '待交接',
  handoff_overdue: '逾期未传递',
  completed: '已完成'
}

function activityStatusText(status) {
  return (ACTIVITY_STATUS[status] && ACTIVITY_STATUS[status].text) || status
}

function activityStatusClass(status) {
  return (ACTIVITY_STATUS[status] && ACTIVITY_STATUS[status].className) || ''
}

function participationStatusText(status) {
  return PARTICIPATION_STATUS[status] || status
}

module.exports = {
  ACTIVITY_STATUS,
  PARTICIPATION_STATUS,
  activityStatusText,
  activityStatusClass,
  participationStatusText
}
